// External modules and React-related imports
import React from 'react';
import { useIntl } from 'react-intl';
import { StyleSheet, View } from 'react-native';

// Application utilities and constants
import spacing from '@/constants/spacing';
import { useAuth } from '@/hooks/useAuth';

// UI Components
import { ThemedButton } from '@/components/themed-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

function AccountScreen() {
  const intl = useIntl();
  const { signOut, user } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          {intl.formatMessage({ id: 'account.title' })}
        </ThemedText>
        
        {user && (
          <ThemedText style={styles.email}>{user.email}</ThemedText>
        )}

        <ThemedButton
          title={intl.formatMessage({ id: 'account.logoutButton' })}
          onPress={handleLogout}
          variant="outline"
          style={styles.logoutButton}
        />
      </View>
    </ThemedView>
  );
}

export default AccountScreen;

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
    marginBottom: spacing.lg,
  },
  email: {
    marginBottom: spacing.xl,
    opacity: 0.7,
  },
  logoutButton: {
    minWidth: 200,
  },
});
