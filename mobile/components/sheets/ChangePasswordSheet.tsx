import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { users } from '@/services/users';

const ChangePasswordSheet = forwardRef<BottomSheetModal>((props, ref) => {
  const snapPoints = ['50%'];
  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');
  const [loading, setLoading] = useState(false);

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleSave = async () => {
    if (novaSenha.length < 8) return Alert.alert('Erro', 'A nova senha deve ter no mínimo 8 caracteres.');
    if (novaSenha !== confirmacao) return Alert.alert('Erro', 'As senhas não coincidem.');
    setLoading(true);
    try {
      await users.changePassword({ senhaAtual, novaSenha });
      (ref as any)?.current?.dismiss();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Alterar Senha</Text>
        <TextInput style={styles.input} placeholder="Senha atual" value={senhaAtual} onChangeText={setSenhaAtual} secureTextEntry />
        <TextInput style={styles.input} placeholder="Nova senha (min 8)" value={novaSenha} onChangeText={setNovaSenha} secureTextEntry />
        <TextInput style={styles.input} placeholder="Confirmação" value={confirmacao} onChangeText={setConfirmacao} secureTextEntry />
        <TouchableOpacity style={styles.button} onPress={handleSave} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Salvando...' : 'Salvar'}</Text>
        </TouchableOpacity>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 16 },
  input: { backgroundColor: '#fff', borderRadius: 13, padding: 12, marginBottom: 16, borderColor: '#b7f0d4', borderWidth: 1, color: '#0a2e1f', fontFamily: 'Sora-Regular' },
  button: { backgroundColor: '#27c97a', padding: 16, borderRadius: 18, alignItems: 'center' },
  buttonText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 16 },
});

export default ChangePasswordSheet;
