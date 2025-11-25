import { useCallback, useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { AuthPayload, RetailerTeam, Session } from "../types/session";

const SESSION_STORAGE_KEY = "xtr_mobile_session";
const IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

const emailTeamRules: Record<string, { team: RetailerTeam; message: string }> = {
  "neil@xtechsrenewables.com.au": {
    team: "project-management",
    message: "This account can only access the Project Management team. Please pick Project Management to continue.",
  },
  "james@xtechsrenewables.com.au": {
    team: "sales",
    message: "This account is restricted to the Sales team. Please pick Sales to continue.",
  },
  "paperwork@xtechsrenewables.com.au": {
    team: "operations",
    message: "This account can only access the Operations team. Please pick Operations to continue.",
  },
  "ashley@xtechsrenewables.com.au": {
    team: "on-field",
    message: "This account is restricted to the On-Field team. Please pick On-Field to continue.",
  },
  "liam@xtechsrenewables.com.au": {
    team: "on-field",
    message: "This account is restricted to the On-Field team. Please pick On-Field to continue.",
  },
};

export const useSessionState = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isHydrated, setHydrated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const persistSession = useCallback(async (value: Session | null) => {
    if (!value) {
      await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
      return;
    }
    await AsyncStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(value));
  }, []);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_STORAGE_KEY);
        if (!raw) {
          return;
        }
        const parsed = JSON.parse(raw) as Session;
        if (!parsed?.userRole) {
          await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
          return;
        }
        if (Date.now() - parsed.lastActive >= IDLE_TIMEOUT_MS) {
          await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
          return;
        }
        if (isMounted) {
          setSession(parsed);
        }
      } catch {
        await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
      } finally {
        if (isMounted) {
          setHydrated(true);
        }
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const logout = useCallback(async () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    await AsyncStorage.removeItem(SESSION_STORAGE_KEY);
    setSession(null);
  }, []);

  const login = useCallback(
    async (payload: AuthPayload) => {
      setError(null);
      const normalizedEmail = payload.email.trim().toLowerCase();
      if (!normalizedEmail) {
        setError("Email is required to continue.");
        return;
      }

      let resolvedRole = payload.userRole;
      let resolvedTeam = payload.userRole === "retailer" ? payload.team ?? null : null;

      const teamRule = emailTeamRules[normalizedEmail];
      if (teamRule) {
        if (payload.userRole !== "retailer" || payload.team !== teamRule.team) {
          setError(teamRule.message);
          return;
        }
        resolvedRole = "retailer";
        resolvedTeam = teamRule.team;
      }

      const nextSession: Session = {
        userRole: resolvedRole,
        retailerTeam: resolvedRole === "retailer" ? resolvedTeam ?? null : null,
        userEmail: normalizedEmail,
        lastActive: Date.now(),
      };

      setSession(nextSession);
      await persistSession(nextSession);
    },
    [persistSession]
  );

  const touchSession = useCallback(() => {
    setSession((prev) => {
      if (!prev) {
        return prev;
      }
      const updated = { ...prev, lastActive: Date.now() };
      void persistSession(updated);
      return updated;
    });
  }, [persistSession]);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (!session) {
      return;
    }
    const remaining = IDLE_TIMEOUT_MS - (Date.now() - session.lastActive);
    timeoutRef.current = setTimeout(() => {
      setError("You have been logged out due to inactivity.");
      void logout();
    }, Math.max(remaining, 1));
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [session, logout]);

  const clearError = useCallback(() => setError(null), []);

  return {
    session,
    isHydrated,
    login,
    logout,
    touchSession,
    error,
    clearError,
  };
};

