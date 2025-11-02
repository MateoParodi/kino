// External modules and React-related imports
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

// Application utilities and constants
import { Colors } from '@/constants/theme';
import spacing from '@/constants/spacing';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useAuth } from '@/hooks/useAuth';

// UI Components
import { ThemedButton } from '@/components/themed-button';
import { ThemedLink } from '@/components/themed-link';

export default function LoginScreen() {
  const intl = useIntl();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];
  const { signIn } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!email.trim()) {
      setError(intl.formatMessage({ id: 'auth.login.errorEmailRequired' }));
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(intl.formatMessage({ id: 'auth.login.errorEmailInvalid' }));
      return false;
    }

    if (!password) {
      setError(intl.formatMessage({ id: 'auth.login.errorPasswordRequired' }));
      return false;
    }

    return true;
  };

  const handleLogin = async () => {
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const { error } = await signIn(email, password);

      if (error) {
        setError(error.message || intl.formatMessage({ id: 'auth.login.errorSignInFailed' }));
        setLoading(false);
        return;
      }

      // Login successful - navigate to tabs
      router.replace('/(tabs)');
    } catch {
      setError(intl.formatMessage({ id: 'auth.login.errorUnexpected' }));
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          {intl.formatMessage({ id: 'auth.login.title' })}
        </Text>
        <Text style={[styles.subtitle, { color: colors.icon }]}>
          {intl.formatMessage({ id: 'auth.login.subtitle' })}
        </Text>

        <View style={styles.form}>
          {error ? (
            <View style={[styles.errorContainer, { backgroundColor: '#FF6B6B20' }]}>
              <Text style={[styles.errorText, { color: '#FF6B6B' }]}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: colors.text }]}>
              {intl.formatMessage({ id: 'auth.login.email' })}
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: '#1C2C30',
                  color: colors.text,
                  borderColor: colors.tint,
                  borderWidth: 1,
                },
              ]}
              placeholder={intl.formatMessage({ id: 'auth.login.emailPlaceholder' })}
              placeholderTextColor="#E8A09E"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: colors.text }]}>
              {intl.formatMessage({ id: 'auth.login.password' })}
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: '#1C2C30',
                  color: colors.text,
                  borderColor: colors.tint,
                  borderWidth: 1,
                },
              ]}
              placeholder={intl.formatMessage({ id: 'auth.login.passwordPlaceholder' })}
              placeholderTextColor="#E8A09E"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              editable={!loading}
            />
          </View>

          <ThemedButton
            title={intl.formatMessage({ id: 'auth.login.button' })}
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.button}
          />

          <ThemedLink
            title={intl.formatMessage({ id: 'auth.login.signUpLink' })}
            onPress={() => router.push('/(auth)/register')}
            disabled={loading}
            style={styles.linkButton}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: spacing.xl,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  input: {
    padding: spacing.md,
    borderRadius: 12,
    fontSize: 16,
  },
  button: {
    marginTop: spacing.sm,
  },
  linkButton: {
    marginTop: spacing.md,
  },
  errorContainer: {
    padding: 12,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  errorText: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
});
