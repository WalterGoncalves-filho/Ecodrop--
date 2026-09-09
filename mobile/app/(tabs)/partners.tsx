import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Partners() {
  return (
    <View style={styles.container}>
      <Text>Parceiros</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});
