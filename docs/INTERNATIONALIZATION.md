# Internationalization (i18n) Guide

This app uses `expo-localization` and `react-intl` for internationalization support.

## Supported Languages

- **English (en)** - Default language
- **Spanish (es)**

## How It Works

The app automatically detects the device's language on startup and uses the appropriate translations. If the device language is not supported, it defaults to English.

## Project Structure

```
/locales
  ├── en.ts          # English translations
  ├── es.ts          # Spanish translations
  └── index.ts       # Exports all translations

/contexts
  └── I18nContext.tsx # I18n provider and context
```

## Usage in Components

### Using translations with `useIntl`

According to the project's coding rules, always use `useIntl` instead of `injectIntl`:

```typescript
import { useIntl } from 'react-intl';

function MyComponent() {
  const intl = useIntl();
  
  return (
    <Text>
      {intl.formatMessage({ id: 'common.loading' })}
    </Text>
  );
}
```

### Common use cases

#### Simple text translation
```typescript
const intl = useIntl();
const title = intl.formatMessage({ id: 'auth.login.title' });
```

#### Placeholder text
```typescript
<TextInput
  placeholder={intl.formatMessage({ id: 'auth.login.emailPlaceholder' })}
/>
```

#### Alert/Dialog text
```typescript
Alert.alert(
  intl.formatMessage({ id: 'auth.register.successTitle' }),
  intl.formatMessage({ id: 'auth.register.successMessage' })
);
```

## Changing Language Programmatically

To change the language at runtime, use the `useI18n` hook:

```typescript
import { useI18n } from '@/contexts/I18nContext';

function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  
  return (
    <View>
      <Pressable onPress={() => setLocale('en')}>
        <Text>English</Text>
      </Pressable>
      <Pressable onPress={() => setLocale('es')}>
        <Text>Español</Text>
      </Pressable>
    </View>
  );
}
```

## Adding New Translations

### 1. Add translation keys to both language files

**locales/en.ts:**
```typescript
export default {
  // ... existing translations
  'myFeature.title': 'My Feature Title',
  'myFeature.description': 'This is a description',
};
```

**locales/es.ts:**
```typescript
export default {
  // ... existing translations
  'myFeature.title': 'Título de Mi Función',
  'myFeature.description': 'Esta es una descripción',
};
```

### 2. Use in your components

```typescript
function MyFeature() {
  const intl = useIntl();
  
  return (
    <View>
      <Text>{intl.formatMessage({ id: 'myFeature.title' })}</Text>
      <Text>{intl.formatMessage({ id: 'myFeature.description' })}</Text>
    </View>
  );
}
```

## Translation Key Naming Convention

Use a hierarchical naming structure with dots:

- `common.*` - Common/shared translations
- `auth.login.*` - Login screen translations
- `auth.register.*` - Register screen translations
- `tabs.*` - Tab navigation labels
- `onboarding.*` - Onboarding screen translations
- `[feature].[screen].[element]` - Feature-specific translations

## Best Practices

1. **Always add keys to ALL language files** - This prevents missing translation errors
2. **Use descriptive key names** - Make it clear what the translation is for
3. **Group related keys** - Use prefixes to organize translations by feature/screen
4. **Keep translations consistent** - Use the same tone and style across languages
5. **Extract ALL user-facing text** - No hardcoded strings in components

## Testing Translations

To test different languages during development:

1. Change your device/simulator language settings, OR
2. Use the language switcher component (if implemented)

## Adding a New Language

To add support for a new language (e.g., French):

1. Create `/locales/fr.ts` with all translation keys
2. Add it to `/locales/index.ts`:
```typescript
import fr from './fr';

export const messages = {
  en,
  es,
  fr, // Add new language
};
```
3. The app will automatically detect and use the new language if the device is set to French

## Current Translation Coverage

- ✅ Login screen
- ✅ Register screen
- ✅ Start/Welcome screen
- ✅ Onboarding screen 3
- ✅ Tab navigation labels
- ✅ Common messages (loading, errors, etc.)

## Future Considerations

- Add more languages as needed
- Consider using a translation management service for larger scale
- Add date/time formatting with `intl.formatDate()` and `intl.formatTime()`
- Add number formatting with `intl.formatNumber()` for currency, percentages, etc.

