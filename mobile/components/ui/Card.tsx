import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@/constants/theme';

export function Card({ children, style, onPress }: any) {
  const Comp = onPress ? TouchableOpacity : View;
  return <Comp style={[styles.card, style]} onPress={onPress} activeOpacity={0.98}>{children}</Comp>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: theme.colors.branco, borderRadius: theme.radius.card, padding: 16, shadowColor: theme.colors.sombra, shadowOpacity: 1, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4, marginVertical: 8 }
});
