// External modules and React-related imports
import { useRouter } from 'expo-router';
import React from 'react';
import { useIntl } from 'react-intl';
import { StyleSheet, Text, View } from 'react-native';

// Application utilities and constants
import { Colors } from '@/constants/theme';
import spacing from '@/constants/spacing';
import { useColorScheme } from '@/hooks/use-color-scheme';

// UI Components
import { ThemedButton } from '@/components/themed-button';

export default function Onboarding3Screen() {
  const intl = useIntl();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={styles.icon}>⭐</Text>
        <Text style={[styles.title, { color: colors.text }]}>
          {intl.formatMessage({ id: 'onboarding.screen3.title' })}
        </Text>
        <Text style={[styles.description, { color: colors.icon }]}>
          {intl.formatMessage({ id: 'onboarding.screen3.description' })}
        </Text>
      </View>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          <View
            style={[styles.paginationDot, { backgroundColor: colors.icon, opacity: 0.3 }]}
          />
          <View
            style={[styles.paginationDot, { backgroundColor: colors.icon, opacity: 0.3 }]}
          />
          <View style={[styles.paginationDot, { backgroundColor: colors.tint }]} />
        </View>

        <ThemedButton
          title={intl.formatMessage({ id: 'onboarding.screen3.button' })}
          onPress={() => router.push('/(auth)/register')}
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

