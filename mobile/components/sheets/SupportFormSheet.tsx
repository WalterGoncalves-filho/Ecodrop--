import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

const SupportFormSheet = forwardRef<BottomSheetModal>((props, ref) => {
  const snapPoints = ['80%'];
  const [categoria, setCategoria] = useState('');
  const [assunto, setAssunto] = useState('');
  const [prioridade, setPrioridade] = useState('');
  const [descricao, setDescricao] = useState('');
  const [loading, setLoading] = useState(false);

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleSubmit = async () => {
    setLoading(true);
    // await support.createTicket({ categoria, assunto, prioridade, descricao });
    setLoading(false);
    (ref as any)?.current?.dismiss();
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Novo Ticket</Text>
        <TextInput style={styles.input} placeholder="Categoria (Conta, Carteira...)" value={categoria} onChangeText={setCategoria} />
        <TextInput style={styles.input} placeholder="Assunto" value={assunto} onChangeText={setAssunto} />
        <TextInput style={styles.input} placeholder="Prioridade (Baixa, Média, Alta)" value={prioridade} onChangeText={setPrioridade} />
        <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top' }]} placeholder="Descrição" value={descricao} onChangeText={setDescricao} multiline />
        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Enviando...' : 'Enviar Ticket'}</Text>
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

export default SupportFormSheet;
