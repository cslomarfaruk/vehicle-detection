import { StyleSheet } from 'react-native';

export const Colors = {
  primary: '#3b82f6', // Modern blue
  primaryDark: '#2563eb',
  background: '#0f172a', // Slate 900
  surface: '#1e293b', // Slate 800
  text: '#f8fafc', // Slate 50
  textMuted: '#94a3b8', // Slate 400
  border: '#334155', // Slate 700
  error: '#ef4444',
  success: '#22c55e',
  warning: '#eab308',
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.6)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const Typography = StyleSheet.create({
  h1: { fontSize: 32, fontWeight: 'bold', color: Colors.text },
  h2: { fontSize: 24, fontWeight: 'bold', color: Colors.text },
  h3: { fontSize: 20, fontWeight: '600', color: Colors.text },
  body: { fontSize: 16, color: Colors.text },
  bodySm: { fontSize: 14, color: Colors.textMuted },
  caption: { fontSize: 12, color: Colors.textMuted },
});

export const GlobalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.md,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
