import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ScreenContainerProps = {
  children: React.ReactNode;
  padding?: number;
};

export const ScreenContainer: React.FC<ScreenContainerProps> = ({ children, padding = 20 }) => (
  <SafeAreaView style={styles.safe}>
    <ScrollView contentContainerStyle={[styles.content, { padding }]}>
      <View style={styles.inner}>{children}</View>
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    paddingBottom: 48,
  },
  inner: {
    flex: 1,
  },
});

