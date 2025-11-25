import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { ListCard } from "../components/ListCard";
import { ScreenContainer } from "../components/ScreenContainer";
import { Section } from "../components/Section";
import { subcontractorJobs } from "../data/sampleData";
import { useTouchOnFocus } from "../hooks/useTouchOnFocus";

export const SubcontractorDashboard = () => {
  useTouchOnFocus();
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Assigned jobs</Text>
        <Text style={styles.subtitle}>Upload photos, mark blockers, and sync to the retailer instantly.</Text>
      </View>
      <Section title="Upcoming installs" subtitle="Sorted by due date">
        {subcontractorJobs.map((job) => (
          <ListCard key={job.id} title={job.title} subtitle={job.subtitle} meta={job.meta} status={job.status} />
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

