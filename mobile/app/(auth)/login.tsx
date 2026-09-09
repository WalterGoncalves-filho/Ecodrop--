import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { FormGroup } from '@/components/forms/FormGroup';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/stores/authStore';

export default function Login() {
  const router = useRouter();
  const { login, isLoading } = useAuthStore();
  
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !senha.trim()) {
      Alert.alert('Campos obrigatórios', 'Por favor, preencha o e-mail e a senha.');
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), senha);
      router.replace('/(tabs)/');
    } catch (error: any) {
      console.error('Login error:', error);
      const msg = error.response?.data?.detail || error.message || 'Credenciais inválidas. Verifique e-mail e senha.';
      Alert.alert('Erro ao entrar', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo de volta! 🌿</Text>
      <Text style={styles.subtitle}>Entre para continuar reciclando</Text>
      
      <FormGroup 
        label="Email" 
        placeholder="seu@email.com" 
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      
      <FormGroup 
        label="Senha" 
        placeholder="********" 
        value={senha}
        onChangeText={setSenha}
        secureTextEntry 
      />
      
      <Button 
        title="Entrar" 
        onPress={handleLogin} 
        variant="primary" 
        loading={loading}
      />
      
      <Button 
        title="Criar conta" 
        onPress={() => router.push('/(auth)/register')} 
        variant="ghost" 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: theme.colors.bg, justifyContent: 'center' },
  title: { fontSize: 24, fontFamily: theme.fonts.display, color: theme.colors.g1 },
  subtitle: { marginBottom: 20, color: theme.colors.cinza }
});
