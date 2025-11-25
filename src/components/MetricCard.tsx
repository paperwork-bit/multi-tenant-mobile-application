import React from "react";
import { StyleSheet, Text, View } from "react-native";

type MetricCardProps = {
  label: string;
  value: string;
  trend?: string;
  trendDirection?: "up" | "down";
};

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, trend, trendDirection = "up" }) => (
  <View style={styles.card}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
    {trend ? (
      <Text style={[styles.trend, trendDirection === "up" ? styles.trendUp : styles.trendDown]}>
        {trendDirection === "up" ? "▲" : "▼"} {trend}
      </Text>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 16,
    flex: 1,
    marginRight: 12,
    marginBottom: 12,
    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  label: {
    fontSize: 14,
    color: "#475467",
  },
  value: {
    fontSize: 24,
    fontWeight: "700",
    marginTop: 8,
    color: "#0f172a",
  },
  trend: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "600",
  },
  trendUp: {
    color: "#059669",
  },
  trendDown: {
    color: "#ef4444",
  },
});

