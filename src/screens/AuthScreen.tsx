import React, { useMemo, useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { useSessionContext } from "../context/SessionContext";
import { RetailerTeam, UserRole } from "../types/session";

const roles: Array<{ label: string; value: UserRole }> = [
  { label: "Retailer", value: "retailer" },
  { label: "Subcontractor", value: "subcontractor" },
  { label: "Inspector", value: "inspector" },
];

const retailerTeams: Array<{ label: string; value: RetailerTeam }> = [
  { label: "Sales", value: "sales" },
  { label: "On-Field", value: "on-field" },
  { label: "Project Management", value: "project-management" },
  { label: "Operations", value: "operations" },
];

export const AuthScreen = () => {
  const { login, error, clearError } = useSessionContext();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("retailer");
  const [team, setTeam] = useState<RetailerTeam>("sales");
  const [isSubmitting, setSubmitting] = useState(false);

  const helperText = useMemo(() => {
    if (role === "retailer") {
      return "Pick the retailer team that matches your on-field responsibility.";
    }
    if (role === "subcontractor") {
      return "Access installation schedules and files assigned to your company.";
    }
    return "View inspection queues, submit reports and sync with the web console.";
  }, [role]);

  const handleSignIn = async () => {
    if (!email.trim()) {
      Alert.alert("Email required", "Please enter a work email to continue.");
      return;
    }

    setSubmitting(true);
    await login({
      email,
      userRole: role,
      team: role === "retailer" ? team : null,
    });
    setSubmitting(false);
  };

  return (
    <KeyboardAvoidingView style={styles.safe} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.card}>
        <Text style={styles.logo}>xTechs Renewables</Text>
        <Text style={styles.title}>Multi-tenant Control Center</Text>
        <Text style={styles.description}>{helperText}</Text>

        {error ? (
          <TouchableOpacity onPress={clearError} style={styles.errorBadge}>
            <Text style={styles.errorText}>{error}</Text>
          </TouchableOpacity>
        ) : null}

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Work Email</Text>
          <TextInput
            placeholder="team@xtechsrenewables.com.au"
            placeholderTextColor="#94a3b8"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Role</Text>
          <View style={styles.chipRow}>
            {roles.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[styles.chip, role === option.value && styles.chipActive]}
                onPress={() => setRole(option.value)}
              >
                <Text style={[styles.chipText, role === option.value && styles.chipTextActive]}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {role === "retailer" ? (
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Retailer Team</Text>
            <View style={styles.chipRow}>
              {retailerTeams.map((option) => (
                <TouchableOpacity
                  key={option.value}
                  style={[styles.chipSmall, team === option.value && styles.chipActive]}
                  onPress={() => setTeam(option.value)}
                >
                  <Text style={[styles.chipText, team === option.value && styles.chipTextActive]}>{option.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : null}

        <TouchableOpacity style={styles.submit} onPress={handleSignIn} disabled={isSubmitting}>
          <Text style={styles.submitText}>{isSubmitting ? "Signing in..." : "Enter workspace"}</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footer}>© 2025 xTechs Renewables Pty Ltd</Text>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 480,
    backgroundColor: "#ffffff",
    padding: 24,
    borderRadius: 24,
  },
  logo: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0284c7",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
  },
  description: {
    fontSize: 15,
    color: "#475467",
    marginTop: 8,
    marginBottom: 16,
  },
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: "#0f172a",
    backgroundColor: "#f8fafc",
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  chipSmall: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  chipActive: {
    backgroundColor: "#0ea5e9",
    borderColor: "#0ea5e9",
  },
  chipText: {
    fontSize: 14,
    color: "#475467",
    fontWeight: "600",
  },
  chipTextActive: {
    color: "#ffffff",
  },
  submit: {
    marginTop: 8,
    backgroundColor: "#0ea5e9",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  footer: {
    marginTop: 16,
    color: "#cbd5f5",
    fontSize: 13,
  },
  errorBadge: {
    backgroundColor: "#fee2e2",
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  errorText: {
    color: "#b91c1c",
    fontWeight: "600",
  },
});

