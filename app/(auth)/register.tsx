// External modules and React-related imports
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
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

export default function RegisterScreen() {
  const intl = useIntl();
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];
  const { signUp } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!name.trim()) {
      setError(intl.formatMessage({ id: 'auth.register.errorNameRequired' }));
      return false;
    }

    if (!email.trim()) {
      setError(intl.formatMessage({ id: 'auth.register.errorEmailRequired' }));
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError(intl.formatMessage({ id: 'auth.register.errorEmailInvalid' }));
      return false;
    }

    if (!password) {
      setError(intl.formatMessage({ id: 'auth.register.errorPasswordRequired' }));
      return false;
    }

    if (password.length < 6) {
      setError(intl.formatMessage({ id: 'auth.register.errorPasswordLength' }));
      return false;
    }

    if (password !== confirmPassword) {
      setError(intl.formatMessage({ id: 'auth.register.errorPasswordMismatch' }));
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const { error } = await signUp(email, password, name);

      if (error) {
        setError(error.message || intl.formatMessage({ id: 'auth.register.errorCreateAccountFailed' }));
        setLoading(false);
        return;
      }

      // Registration successful
      Alert.alert(
        intl.formatMessage({ id: 'auth.register.successTitle' }),
        intl.formatMessage({ id: 'auth.register.successMessage' }),
        [
          {
            text: intl.formatMessage({ id: 'common.ok' }),
            onPress: () => router.push('/(auth)/login'),
          },
        ]
      );
    } catch {
      setError(intl.formatMessage({ id: 'auth.register.errorUnexpected' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>
            {intl.formatMessage({ id: 'auth.register.title' })}
          </Text>
          <Text style={[styles.subtitle, { color: colors.icon }]}>
            {intl.formatMessage({ id: 'auth.register.subtitle' })}
          </Text>

          <View style={styles.form}>
            {error ? (
              <View style={[styles.errorContainer, { backgroundColor: '#FF6B6B20' }]}>
                <Text style={[styles.errorText, { color: '#FF6B6B' }]}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: colors.text }]}>
                {intl.formatMessage({ id: 'auth.register.name' })}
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
                placeholder={intl.formatMessage({ id: 'auth.register.namePlaceholder' })}
                placeholderTextColor="#E8A09E"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: colors.text }]}>
                {intl.formatMessage({ id: 'auth.register.email' })}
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
                placeholder={intl.formatMessage({ id: 'auth.register.emailPlaceholder' })}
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
                {intl.formatMessage({ id: 'auth.register.password' })}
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
                placeholder={intl.formatMessage({ id: 'auth.register.passwordPlaceholder' })}
                placeholderTextColor="#E8A09E"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: colors.text }]}>
                {intl.formatMessage({ id: 'auth.register.confirmPassword' })}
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
                placeholder={intl.formatMessage({ id: 'auth.register.confirmPasswordPlaceholder' })}
                placeholderTextColor="#E8A09E"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                editable={!loading}
              />
            </View>

            <ThemedButton
              title={intl.formatMessage({ id: 'auth.register.button' })}
              onPress={handleRegister}
              loading={loading}
              disabled={loading}
              style={styles.button}
            />

            <ThemedLink
              title={intl.formatMessage({ id: 'auth.register.signInLink' })}
              onPress={() => router.push('/(auth)/login')}
              disabled={loading}
              style={styles.linkButton}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 40,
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
