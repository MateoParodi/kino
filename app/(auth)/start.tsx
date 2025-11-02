// External modules and React-related imports
import { useRouter } from 'expo-router';
import React from 'react';
import { useIntl } from 'react-intl';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Application utilities and constants
import spacing from '@/constants/spacing';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// UI Components
import { ThemedButton } from '@/components/themed-button';
import { ThemedLink } from '@/components/themed-link';

export default function StartScreen() {
  const intl = useIntl();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>

    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <View style={styles.titleContainer}>

        <Text style={[styles.title, { color: colors.text }]}>
          {intl.formatMessage({ id: 'onboarding.start.title' })}
        </Text>
        <Text style={[styles.subtitle, { color: colors.icon }]}>
          {intl.formatMessage({ id: 'onboarding.start.subtitle' })}
        </Text>
        </View>

        <View style={styles.buttonContainer}>
          <ThemedButton
            title={intl.formatMessage({ id: 'onboarding.start.button' })}
            onPress={() => router.push('/(auth)/onboarding1')}
            style={styles.startButton}
          />
          <View style={styles.loginContainer}>
            <ThemedLink
              title={intl.formatMessage({ id: 'onboarding.start.loginLink' })}
              onPress={() => router.push('/(auth)/login')}
              variant="primary"
            />
          </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 48,
    textAlign: 'center',
    lineHeight: spacing.lg,
  },
  buttonContainer: {
    marginBottom: spacing.md,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  loginPrompt: {
    fontSize: 16,
  },
  titleContainer: {
    flex: 1,
  },
  startButton: {
    marginBottom: spacing.md,
  }
});

