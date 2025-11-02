// External modules and React-related imports
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

// Application utilities and constants
import { Colors } from '@/constants/theme';
import spacing from '@/constants/spacing';
import { useI18n } from '@/contexts/I18nContext';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Types
import { Locale } from '@/locales';

/**
 * A simple language switcher component that allows users to change the app language.
 * You can place this component in your settings/account screen.
 */
export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const languages: { code: Locale; name: string; nativeName: string }[] = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'es', name: 'Spanish', nativeName: 'Español' },
  ];

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>Language / Idioma</Text>
      {languages.map((language) => (
        <Pressable
          key={language.code}
          style={[
            styles.languageButton,
            {
              backgroundColor: locale === language.code ? colors.tint : 'transparent',
              borderColor: colors.tint,
              borderWidth: 1,
            },
          ]}
          onPress={() => setLocale(language.code)}
        >
          <Text
            style={[
              styles.languageText,
              {
                color: locale === language.code ? '#283C41' : colors.text,
                fontWeight: locale === language.code ? '600' : '400',
              },
            ]}
          >
            {language.nativeName}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  languageButton: {
    paddingVertical: 12,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.sm,
  },
  languageText: {
    fontSize: 16,
  },
});

