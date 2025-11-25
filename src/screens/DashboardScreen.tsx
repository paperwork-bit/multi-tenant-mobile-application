import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { ListCard } from "../components/ListCard";
import { MetricCard } from "../components/MetricCard";
import { ScreenContainer } from "../components/ScreenContainer";
import { Section } from "../components/Section";
import { actionCards, dashboardMetrics, pipelineHighlights, teamLoad } from "../data/sampleData";
import { useTouchOnFocus } from "../hooks/useTouchOnFocus";

export const DashboardScreen = () => {
  useTouchOnFocus();

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.kicker}>Command center</Text>
        <Text style={styles.title}>Good morning, here is today’s status.</Text>
        <Text style={styles.subtitle}>Stay ahead of site visits, installation risks and finance queues.</Text>
      </View>

      <View style={styles.metricGrid}>
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </View>

      <Section title="Pipeline flash" subtitle="Top work items that need attention">
        {pipelineHighlights.map((item) => (
          <ListCard key={item.id} title={item.title} subtitle={item.subtitle} meta={item.meta} status={item.status} />
        ))}
      </Section>

      <Section title="Next actions" subtitle="Automatically curated from leads, installs and finance">
        {actionCards.map((item) => (
          <ListCard key={item.id} title={item.title} subtitle={item.subtitle} meta={item.meta} status={item.status} />
        ))}
      </Section>

      <Section title="Team load" subtitle="Balanced staffing keeps install promises on track">
        {teamLoad.map((item) => (
          <ListCard key={item.id} title={item.title} subtitle={item.subtitle} meta={item.meta} status={item.status} />
        ))}
      </Section>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 24,
  },
  kicker: {
    textTransform: "uppercase",
    letterSpacing: 1,
    color: "#0ea5e9",
    fontWeight: "700",
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    fontSize: 15,
    color: "#475467",
    marginTop: 6,
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -12,
    marginBottom: 12,
  },
});

