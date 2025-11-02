// External modules and React-related imports
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Application utilities and constants
import { Colors } from '@/constants/theme';
import spacing from '@/constants/spacing';
import { useColorScheme } from '@/hooks/use-color-scheme';

// UI Components
import { ThemedButton } from '@/components/themed-button';

export default function Onboarding1Screen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={styles.icon}>👥</Text>
        <Text style={[styles.title, { color: colors.text }]}>
          Discover What Your Friends Watch
        </Text>
        <Text style={[styles.description, { color: colors.icon }]}>
          See what your friends are watching and loving. No more forgetting great
          recommendations or scrolling endlessly.
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          <View style={[styles.paginationDot, { backgroundColor: colors.tint }]} />
          <View
            style={[styles.paginationDot, { backgroundColor: colors.icon, opacity: 0.3 }]}
          />
          <View
            style={[styles.paginationDot, { backgroundColor: colors.icon, opacity: 0.3 }]}
          />
        </View>

        <ThemedButton
          title="Next"
          onPress={() => router.push('/(auth)/onboarding2')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: 400,
    alignSelf: 'center',
  },
  icon: {
    fontSize: 80,
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: spacing.lg,
  },
  footer: {
    paddingBottom: 60,
    paddingTop: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  paginationDot: {
    width: spacing.sm,
    height: spacing.sm,
    borderRadius: spacing.xs,
  },
});

