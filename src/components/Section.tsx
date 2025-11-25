import React from "react";
import { StyleSheet, Text, View } from "react-native";

type SectionProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onActionPress?: () => void;
  children: React.ReactNode;
};

export const Section: React.FC<SectionProps> = ({ title, subtitle, actionLabel, onActionPress, children }) => (
  <View style={styles.section}>
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>{title}</Text>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
      {actionLabel ? (
        <Text style={styles.action} onPress={onActionPress}>
          {actionLabel}
        </Text>
      ) : null}
    </View>
    {children}
  </View>
);

const styles = StyleSheet.create({
  section: {
    marginBottom: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 14,
    color: "#475467",
    marginTop: 2,
  },
  action: {
    fontSize: 14,
    color: "#0ea5e9",
    fontWeight: "600",
  },
});

