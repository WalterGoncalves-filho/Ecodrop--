import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export function Button({ title, onPress, variant = 'primary', loading, disabled, fullWidth = true }: any) {
  const isPrimary = variant === 'primary';
  const Wrapper: any = isPrimary ? LinearGradient : TouchableOpacity;
  const wrapperProps = isPrimary ? { colors: [theme.colors.gv, '#1fa865'], style: [styles.btn, fullWidth && styles.full] } : { style: [styles.btn, fullWidth && styles.full, variant === 'ghost' && styles.ghost, variant === 'danger' && styles.danger] };
  
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled || loading} activeOpacity={0.9}>
      <Wrapper {...wrapperProps}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{title}</Text>}
      </Wrapper>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 16, borderRadius: theme.radius.lg, alignItems: 'center', justifyContent: 'center', marginVertical: 8 },
  full: { width: '100%' },
  text: { color: '#fff', fontFamily: theme.fonts.body, fontWeight: 'bold' },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#fff' },
  ghostText: { color: theme.colors.g1 },
  danger: { backgroundColor: theme.colors.erro }
});
