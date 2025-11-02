// External modules and React-related imports
import LottieView from 'lottie-react-native';
import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  ViewStyle,
} from 'react-native';

// Application utilities and constants
import spacing from '@/constants/spacing';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Types
export type ThemedButtonProps = TouchableOpacityProps & {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  loading?: boolean;
  fullWidth?: boolean;
  textStyle?: TextStyle;
  lightColor?: string;
  darkColor?: string;
};

export function ThemedButton({
  title,
  variant = 'primary',
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  disabled,
  lightColor,
  darkColor,
  ...rest
}: ThemedButtonProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const backgroundColor = lightColor && darkColor 
    ? (colorScheme === 'light' ? lightColor : darkColor)
    : variant === 'primary'
    ? colors.tint
    : variant === 'secondary'
    ? colors.secondary
    : 'transparent';

  const textColor = variant === 'outline' ? colors.tint : '#283C41';
  const borderColor = variant === 'outline' ? colors.tint : 'transparent';

  const buttonStyle: ViewStyle = {
    backgroundColor,
    borderColor,
    opacity: disabled || loading ? 0.6 : 1,
    ...(fullWidth && { width: '100%' }),
  };

  return (
    <TouchableOpacity
      style={[styles.button, buttonStyle, style]}
      disabled={disabled || loading}
      activeOpacity={0.7}
      {...rest}
    >
      <>
        {loading && (
          <LottieView
            source={require('@/assets/animations/Spinner.json')}
            autoPlay
            loop
            style={styles.lottie}
            colorFilters={[
              {
                keypath: '*',
                color: '#4CAF50',
              },
            ]}
          />
        )}
        <Text style={[styles.text, { color: textColor }, textStyle]}>
          {title}
        </Text>
      </>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xl,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: spacing.xs,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
  },
  lottie: {
    width: 24,
    height: 24,
    position: 'absolute',
    left: spacing.md,
  },
});

