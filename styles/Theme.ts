import { StyleSheet } from 'react-native';

export const colors = {
  background: '#FFF7FB', // very pale pink
  card: '#FFF0F6',
  primary: '#FF6FAF',
  accent: '#FFD9ED',
  text: '#2b2b2b',
  muted: '#6b6b6b',
};

export const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  label: {
    color: colors.text,
    marginBottom: 6,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.accent,
    padding: 8,
    marginVertical: 12,
    borderRadius: 6,
    backgroundColor: '#ffffff',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  title: {
    fontWeight: 'bold',
    color: colors.text,
    fontSize: 16,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
  },
});

export default { colors, globalStyles };
