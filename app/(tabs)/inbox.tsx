import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import React from "react";
import { StyleSheet } from "react-native";

function InboxScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Inbox</ThemedText>
    </ThemedView>
  );
}

export default InboxScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
