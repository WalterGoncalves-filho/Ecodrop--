import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

interface Props {
  point?: any;
}

const PointDetailSheet = forwardRef<BottomSheetModal, Props>(({ point }, ref) => {
  const snapPoints = ['55%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{point?.name || 'Ponto de Coleta'}</Text>
        <Text style={styles.address}>{point?.address || 'Endereço do ponto'}</Text>
        
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{point?.status || 'Aberto'}</Text>
        </View>

        <Text style={styles.sectionTitle}>Horário:</Text>
        <Text style={styles.text}>{point?.hours || '08:00 - 18:00'}</Text>

        <Text style={styles.sectionTitle}>Materiais Aceitos:</Text>
        <View style={styles.tags}>
          {(point?.materials || ['Plástico', 'Vidro', 'Metal']).map((m: string) => (
            <View key={m} style={styles.tag}>
              <Text style={styles.tagText}>{m}</Text>
            </View>
          ))}
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={[styles.btn, styles.btnSchedule]}>
            <Text style={styles.btnText}>Agendar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnRegister]}>
            <Text style={styles.btnText}>Registrar Entrega</Text>
          </TouchableOpacity>
        </View>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 4 },
  address: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 12 },
  statusBox: { backgroundColor: '#b7f0d4', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start', marginBottom: 16 },
  statusText: { color: '#0a2e1f', fontFamily: 'Sora-SemiBold', fontSize: 12 },
  sectionTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', marginTop: 8, marginBottom: 4 },
  text: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#0a2e1f', marginBottom: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  tag: { backgroundColor: '#e2e8f0', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  tagText: { color: '#6b7280', fontFamily: 'Sora-Regular', fontSize: 12 },
  row: { flexDirection: 'row', gap: 16 },
  btn: { flex: 1, padding: 16, borderRadius: 18, alignItems: 'center' },
  btnSchedule: { backgroundColor: '#1976a8' },
  btnRegister: { backgroundColor: '#27c97a' },
  btnText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 14 },
});

export default PointDetailSheet;
