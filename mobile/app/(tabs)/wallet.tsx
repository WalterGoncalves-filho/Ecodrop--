import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Wallet() {
  return (
    <View style={styles.container}>
      <Text>Carteira e Transações</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
