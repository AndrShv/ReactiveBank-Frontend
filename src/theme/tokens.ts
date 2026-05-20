import { Platform } from 'react-native';

export const palette = {
  background: '#0F172A',
  backgroundElevated: '#111C31',
  card: '#1E293B',
  cardSoft: '#22324A',
  cardMuted: '#172033',
  purple: '#7C3AED',
  blue: '#2563EB',
  cyan: '#22D3EE',
  green: '#34D399',
  amber: '#F59E0B',
  pink: '#EC4899',
  white: '#FFFFFF',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  textSoft: '#CBD5E1',
  border: 'rgba(148, 163, 184, 0.16)',
  glass: 'rgba(30, 41, 59, 0.62)',
  glassStrong: 'rgba(15, 23, 42, 0.82)',
};

export const radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  pill: 999,
};

export const spacing = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 22,
  xl: 30,
};

export const typography = {
  fontFamily: Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'system-ui',
  }),
};

export const shadow = {
  glowBlue: {
    shadowColor: palette.blue,
    shadowOpacity: 0.28,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 14 },
    elevation: 12,
  },
  card: {
    shadowColor: '#020617',
    shadowOpacity: 0.3,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 14 },
    elevation: 8,
  },
};
