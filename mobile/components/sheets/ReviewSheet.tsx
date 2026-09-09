import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

interface Props {
  delivery?: any;
}

const ReviewSheet = forwardRef<BottomSheetModal, Props>(({ delivery }, ref) => {
  const snapPoints = ['75%'];
  const [notes, setNotes] = useState('');

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleAction = (status: 'confirmed' | 'rejected') => {
    Alert.alert('Confirmar', `Deseja ${status === 'confirmed' ? 'aprovar' : 'rejeitar'} esta entrega?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Confirmar', onPress: () => {
          // deliveries.reviewDelivery(delivery.id, status, notes)
          (ref as any)?.current?.dismiss();
        } 
      }
    ]);
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Revisar Entrega</Text>
        <Text style={styles.text}>Usuário: {delivery?.userName}</Text>
        <Text style={styles.text}>Itens: {delivery?.items?.length} tipos</Text>
        
        <TextInput style={[styles.input, { height: 100, textAlignVertical: 'top', marginTop: 16 }]} placeholder="Notas do Operador (Opcional)" value={notes} onChangeText={setNotes} multiline />
        
        <View style={styles.row}>
          <TouchableOpacity style={[styles.btn, styles.btnReject]} onPress={() => handleAction('rejected')}>
            <Text style={styles.btnText}>❌ Rejeitar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnApprove]} onPress={() => handleAction('confirmed')}>
            <Text style={styles.btnText}>✅ Aprovar</Text>
          </TouchableOpacity>
        </View>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 16 },
  text: { fontFamily: 'Sora-Regular', fontSize: 16, color: '#0a2e1f', marginBottom: 8 },
  input: { backgroundColor: '#fff', borderRadius: 13, padding: 12, marginBottom: 24, borderColor: '#b7f0d4', borderWidth: 1, color: '#0a2e1f', fontFamily: 'Sora-Regular' },
  row: { flexDirection: 'row', gap: 16, justifyContent: 'space-between' },
  btn: { flex: 1, padding: 16, borderRadius: 18, alignItems: 'center' },
  btnReject: { backgroundColor: '#e53e3e' },
  btnApprove: { backgroundColor: '#27c97a' },
  btnText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 16 },
});

export default ReviewSheet;
