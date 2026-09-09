import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { users } from '@/services/users';

const AddressSheet = forwardRef<BottomSheetModal>((props, ref) => {
  const snapPoints = ['80%'];
  const [cep, setCep] = useState('');
  const [rua, setRua] = useState('');
  const [numero, setNumero] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [loading, setLoading] = useState(false);

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleCepBlur = async () => {
    const cleanCep = cep.replace(/\D/g, '');
    if (cleanCep.length === 8) {
      try {
        const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
        const data = await res.json();
        if (!data.erro) {
          setRua(data.logradouro);
          setBairro(data.bairro);
          setCidade(data.localidade);
          setEstado(data.uf);
        }
      } catch (e) {
        console.error('Erro ao buscar CEP', e);
      }
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await users.updateMe({ endereco: { cep, rua, numero, bairro, cidade, estado } });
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
        <Text style={styles.title}>Endereço</Text>
        <TextInput style={styles.input} placeholder="CEP" value={cep} onChangeText={setCep} onBlur={handleCepBlur} keyboardType="numeric" />
        <TextInput style={styles.input} placeholder="Rua" value={rua} onChangeText={setRua} />
        <TextInput style={styles.input} placeholder="Número" value={numero} onChangeText={setNumero} />
        <TextInput style={styles.input} placeholder="Bairro" value={bairro} onChangeText={setBairro} />
        <TextInput style={styles.input} placeholder="Cidade" value={cidade} onChangeText={setCidade} />
        <TextInput style={styles.input} placeholder="Estado" value={estado} onChangeText={setEstado} />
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

export default AddressSheet;
