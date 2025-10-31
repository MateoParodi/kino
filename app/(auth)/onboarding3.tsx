import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function Onboarding3Screen() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <Text style={styles.icon}>⭐</Text>
        <Text style={[styles.title, { color: colors.text }]}>
          Build Collections, Share Your Taste
        </Text>
        <Text style={[styles.description, { color: colors.icon }]}>
          Create personal collections like "comfort movies" or "plot twists" and let your
          friends explore your curated taste anytime.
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

        <Pressable
          style={[styles.button, { backgroundColor: colors.tint }]}
          onPress={() => router.push('/(auth)/register')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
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
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    paddingBottom: 60,
    paddingTop: 20,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    gap: 8,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#283C41',
    fontSize: 18,
    fontWeight: '600',
  },
});

