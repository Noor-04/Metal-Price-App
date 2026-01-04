// Minimal, Clean Theme Configuration
import { Platform } from 'react-native';

export const COLORS = {
  primary: '#000000', // Black
  primaryDark: '#1a1a1a',
  primaryLight: '#333333',

  secondary: '#666666',
  secondaryDark: '#444444',

  accent: '#000000',

  background: '#FFFFFF',
  backgroundDark: '#F5F5F5',

  surface: '#FFFFFF',
  surfaceElevated: '#FAFAFA',

  text: '#000000',
  textSecondary: '#666666',
  textLight: '#999999',
  textDark: '#000000',

  success: '#000000',
  error: '#000000',
  warning: '#000000',
  info: '#000000',

  border: '#E5E5E5',
  divider: '#F0F0F0',

  // Metal specific colors (muted)
  gold: '#000000',
  silver: '#666666',
  platinum: '#333333',
  palladium: '#444444',
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 28,
    fontWeight: '600' as const,
    lineHeight: 36,
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  h3: {
    fontSize: 20,
    fontWeight: '500' as const,
    lineHeight: 28,
  },
  h4: {
    fontSize: 16,
    fontWeight: '500' as const,
    lineHeight: 24,
  },
  body1: {
    fontSize: 15,
    fontWeight: '400' as const,
    lineHeight: 22,
  },
  body2: {
    fontSize: 13,
    fontWeight: '400' as const,
    lineHeight: 18,
  },
  caption: {
    fontSize: 11,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  button: {
    fontSize: 15,
    fontWeight: '500' as const,
    lineHeight: 22,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  full: 9999,
};

const isWeb = Platform.OS === 'web';
const webShadow = (y: number, blur: number, opacity: number) => ({
  boxShadow: `0px ${y}px ${blur}px rgba(0,0,0,${opacity})`,
});

export const SHADOWS = {
  sm: isWeb
    ? webShadow(1, 2, 0.08)
    : {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.02,
        shadowRadius: 1,
        elevation: 1,
      },
  md: isWeb
    ? webShadow(2, 4, 0.1)
    : {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 2,
        elevation: 2,
      },
  lg: isWeb
    ? webShadow(4, 10, 0.12)
    : {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.04,
        shadowRadius: 3,
        elevation: 3,
      },
  xl: isWeb
    ? webShadow(6, 18, 0.16)
    : {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 4,
      },
};
