import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { ListCard } from "../components/ListCard";
import { ScreenContainer } from "../components/ScreenContainer";
import { Section } from "../components/Section";
import { inspectorQueue } from "../data/sampleData";
import { useTouchOnFocus } from "../hooks/useTouchOnFocus";

export const InspectorDashboard = () => {
  useTouchOnFocus();
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Inspection queue</Text>
        <Text style={styles.subtitle}>Submit sign-off, upload photo evidence and send blockers to PM.</Text>
      </View>
      <Section title="Next inspections">
        {inspectorQueue.map((item) => (
          <ListCard key={item.id} title={item.title} subtitle={item.subtitle} meta={item.meta} status={item.status} />
        ))}
      </Section>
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
  subtitle: {
    fontSize: 15,
    color: "#475467",
    marginTop: 4,
  },
});

