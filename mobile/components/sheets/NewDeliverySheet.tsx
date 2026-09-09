import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

const NewDeliverySheet = forwardRef<BottomSheetModal>((props, ref) => {
  const snapPoints = ['85%'];
  const [ponto, setPonto] = useState('');
  const [observacoes, setObservacoes] = useState('');
  const [loading, setLoading] = useState(false);

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleSubmit = async () => {
    setLoading(true);
    // deliveries.createDelivery(...)
    setLoading(false);
    (ref as any)?.current?.dismiss();
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Nova Entrega</Text>
        <TextInput style={styles.input} placeholder="Selecione o Ponto de Coleta" value={ponto} onChangeText={setPonto} />
        
        <Text style={styles.subtitle}>Materiais (ex: PET, Vidro)</Text>
        <TextInput style={styles.input} placeholder="Qtd PET" keyboardType="numeric" />
        
        <TextInput style={[styles.input, { height: 80, textAlignVertical: 'top' }]} placeholder="Observações" value={observacoes} onChangeText={setObservacoes} multiline />
        
        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Registrando...' : 'Registrar Entrega'}</Text>
        </TouchableOpacity>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 16 },
  subtitle: { fontFamily: 'Sora-SemiBold', fontSize: 16, color: '#145c3a', marginBottom: 8, marginTop: 8 },
  input: { backgroundColor: '#fff', borderRadius: 13, padding: 12, marginBottom: 16, borderColor: '#b7f0d4', borderWidth: 1, color: '#0a2e1f', fontFamily: 'Sora-Regular' },
  button: { backgroundColor: '#27c97a', padding: 16, borderRadius: 18, alignItems: 'center', marginTop: 16 },
  buttonText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 16 },
});

export default NewDeliverySheet;
