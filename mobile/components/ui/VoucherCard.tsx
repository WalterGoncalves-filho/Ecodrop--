import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';

export function VoucherCard({ saldo, nivel, nomeNivel }: any) {
  return (
    <LinearGradient colors={[theme.colors.g2, theme.colors.gv]} style={styles.card}>
      <Text style={styles.level}>Nível {nivel} · {nomeNivel} 🌿</Text>
      <Text style={styles.saldo}>{saldo} <Text style={{fontSize: 20}}>Pts</Text></Text>
      <Text style={styles.status}>♻️ Ativo</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: theme.radius.card, marginVertical: 10 },
  level: { color: '#fff', opacity: 0.8 },
  saldo: { color: '#fff', fontSize: 40, fontFamily: theme.fonts.display, marginVertical: 10 },
  status: { color: '#fff', fontWeight: 'bold' }
});
