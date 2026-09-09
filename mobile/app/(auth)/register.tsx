import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { FormGroup } from '@/components/forms/FormGroup';
import { MaskedInput } from '@/components/forms/MaskedInput';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/stores/authStore';

export default function Register() {
  const router = useRouter();
  const { register, login } = useAuthStore();
  
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacaoSenha, setConfirmacaoSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome.trim() || !sobrenome.trim() || !cpf.trim() || !email.trim() || !senha.trim()) {
      Alert.alert('Campos obrigatórios', 'Por favor, preencha todos os campos do cadastro.');
      return;
    }

    if (senha !== confirmacaoSenha) {
      Alert.alert('Senhas não coincidem', 'A confirmação de senha deve ser idêntica à senha.');
      return;
    }

    setLoading(true);
    try {
      await register({
        nome: nome.trim(),
        sobrenome: sobrenome.trim(),
        cpf: cpf.trim(),
        email: email.trim(),
        senha,
        confirmacaoSenha,
      });

      // Faz login automático após cadastro bem-sucedido
      await login(email.trim(), senha);
      Alert.alert('Conta criada com sucesso! 🌱', 'Bem-vindo ao EcoDrop!');
      router.replace('/(tabs)/');
    } catch (error: any) {
      console.error('Register error:', error);
      const msg = error.response?.data?.detail || error.message || 'Não foi possível concluir o cadastro. Verifique os dados informados.';
      Alert.alert('Erro no cadastro', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Criar conta 🌱</Text>
      
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <FormGroup 
            label="Nome" 
            placeholder="Nome" 
            value={nome}
            onChangeText={setNome}
          />
        </View>
        <View style={{ flex: 1 }}>
          <FormGroup 
            label="Sobrenome" 
            placeholder="Sobrenome" 
            value={sobrenome}
            onChangeText={setSobrenome}
          />
        </View>
      </View>
      
      <MaskedInput 
        label="CPF" 
        mask="999.999.999-99" 
        placeholder="000.000.000-00" 
        value={cpf}
        onChangeText={(text) => setCpf(text)}
      />
      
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
      
      <FormGroup 
        label="Confirmar Senha" 
        placeholder="********" 
        value={confirmacaoSenha}
        onChangeText={setConfirmacaoSenha}
        secureTextEntry 
      />
      
      <Button 
        title="Criar minha conta" 
        onPress={handleRegister} 
        variant="primary" 
        loading={loading}
      />
      
      <Button 
        title="Já tenho conta" 
        onPress={() => router.back()} 
        variant="ghost" 
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: theme.colors.bg, flexGrow: 1, justifyContent: 'center' },
  title: { fontSize: 24, fontFamily: theme.fonts.display, color: theme.colors.g1, marginBottom: 20 }
});
