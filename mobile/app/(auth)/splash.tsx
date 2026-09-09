import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'expo-router';

export default function Splash() {
  const router = useRouter();
  return (
    <LinearGradient colors={[theme.colors.g1, theme.colors.g2, theme.colors.azul]} style={styles.container} start={{x: 0, y: 0}} end={{x: 1, y: 1}}>
      <Text style={styles.title}>EcoDrop</Text>
      <Text style={styles.badge}>Recicle · Ganhe · Preserve</Text>
      <View style={styles.footer}>
        <Button title="Entrar na minha conta" onPress={() => router.push('/(auth)/login')} variant="primary" />
        <Button title="Criar conta gratuita" onPress={() => router.push('/(auth)/register')} variant="ghost" />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 40, color: '#fff', fontFamily: theme.fonts.display },
  badge: { color: '#fff', marginTop: 10 },
  footer: { position: 'absolute', bottom: 40, width: '100%', paddingHorizontal: 20 }
});
