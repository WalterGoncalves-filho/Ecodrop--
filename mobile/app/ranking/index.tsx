import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Ranking() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ranking</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontFamily: theme.fonts.display }
});
