import React from "react";
import { StyleSheet, Text, View } from "react-native";

type ListCardProps = {
  title: string;
  subtitle?: string;
  meta?: string;
  status?: string;
};

export const ListCard: React.FC<ListCardProps> = ({ title, subtitle, meta, status }) => (
  <View style={styles.card}>
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {meta ? <Text style={styles.meta}>{meta}</Text> : null}
    </View>
    {status ? <Text style={styles.status}>{status}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#475467",
  },
  meta: {
    fontSize: 13,
    color: "#94a3b8",
    marginTop: 8,
  },
  status: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0ea5e9",
  },
});

