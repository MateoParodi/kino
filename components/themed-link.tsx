// External modules and React-related imports
import React from 'react';
import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
} from 'react-native';

// Application utilities and constants
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

// Types
export type ThemedLinkProps = TouchableOpacityProps & {
  title: string;
  textStyle?: TextStyle;
  variant?: 'primary' | 'secondary';
  lightColor?: string;
  darkColor?: string;
};

export function ThemedLink({
  title,
  style,
  textStyle,
  disabled,
  variant = 'primary',
  lightColor,
  darkColor,
  ...rest
}: ThemedLinkProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const textColor = lightColor && darkColor 
    ? (colorScheme === 'light' ? lightColor : darkColor)
    : variant === 'primary'
    ? colors.tint
    : colors.secondary;

  return (
    <TouchableOpacity
      style={[styles.link, style]}
      disabled={disabled}
      activeOpacity={0.6}
      {...rest}
    >
      <Text style={[styles.text, { color: textColor, opacity: disabled ? 0.5 : 1 }, textStyle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  link: {
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
  },
});

