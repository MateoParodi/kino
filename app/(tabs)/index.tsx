import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from "react";
import { Button, StyleSheet } from "react-native";

import spacing from "@/constants/spacing";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

const Stack = createNativeStackNavigator();

function HomeMainScreen({ navigation }: any) {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Home</ThemedText>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Details")}
      />
    </ThemedView>
  );
}

function DetailsScreen({ navigation }: any) {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Details</ThemedText>
      <Button title="Go Back" onPress={() => navigation.goBack()} />
    </ThemedView>
  );
}

export default function HomeScreen() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeMainScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.md,
  },
});
