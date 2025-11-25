import React, { createContext, useContext } from "react";

import { useSessionState } from "../hooks/useSession";
import { Session } from "../types/session";

type SessionContextValue = {
  session: Session | null;
  isHydrated: boolean;
  login: ReturnType<typeof useSessionState>["login"];
  logout: ReturnType<typeof useSessionState>["logout"];
  touchSession: ReturnType<typeof useSessionState>["touchSession"];
  error: string | null;
  clearError: () => void;
};

const SessionContext = createContext<SessionContextValue>({
  session: null,
  isHydrated: false,
  login: async () => {},
  logout: async () => {},
  touchSession: () => {},
  error: null,
  clearError: () => {},
});

export const SessionProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const value = useSessionState();
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export const useSessionContext = () => useContext(SessionContext);

