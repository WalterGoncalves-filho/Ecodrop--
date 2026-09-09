import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Button title="Sair" onPress={() => {}} variant="danger" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontFamily: theme.fonts.display, marginBottom: 20 }
});
