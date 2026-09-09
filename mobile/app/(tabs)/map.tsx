import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text>Mapa - Marcadores e Filtros aqui</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
