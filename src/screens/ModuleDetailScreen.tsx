import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { EmptyState } from "../components/EmptyState";
import { ListCard } from "../components/ListCard";
import { MetricCard } from "../components/MetricCard";
import { ScreenContainer } from "../components/ScreenContainer";
import { Section } from "../components/Section";
import { moduleConfigs } from "../data/sampleData";
import { useTouchOnFocus } from "../hooks/useTouchOnFocus";
import { ModuleId } from "../types/session";

type ModuleDetailScreenProps = {
  route: { params: { moduleId: ModuleId } };
};

export const ModuleDetailScreen: React.FC<ModuleDetailScreenProps> = ({ route }) => {
  useTouchOnFocus();
  const config = moduleConfigs[route.params.moduleId];

  if (!config) {
    return (
      <ScreenContainer>
        <EmptyState title="Module not found" description="This module is not configured yet." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>{config.title}</Text>
        <Text style={styles.description}>{config.description}</Text>
      </View>

      <View style={styles.metricGrid}>
        {config.metrics.map((metric) => (
          <MetricCard key={`${config.moduleId}-${metric.label}`} {...metric} />
        ))}
      </View>

      {config.sections.map((section) => (
        <Section key={section.title} title={section.title} subtitle={section.subtitle}>
          {section.items.map((item) => (
            <ListCard key={item.id} title={item.title} subtitle={item.subtitle} meta={item.meta} status={item.status} />
          ))}
        </Section>
      ))}

      {config.actions?.length ? (
        <View style={styles.actionRow}>
          {config.actions.map((action) => (
            <View key={action} style={styles.actionChip}>
              <Text style={styles.actionText}>{action}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#0f172a",
  },
  description: {
    fontSize: 15,
    color: "#475467",
    marginTop: 6,
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -12,
    marginBottom: 16,
  },
  actionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 8,
  },
  actionChip: {
    backgroundColor: "#dbeafe",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  actionText: {
    color: "#0369a1",
    fontWeight: "600",
  },
});

