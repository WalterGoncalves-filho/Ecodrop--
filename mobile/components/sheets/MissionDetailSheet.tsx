import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

interface Props {
  mission?: any;
}

const MissionDetailSheet = forwardRef<BottomSheetModal, Props>(({ mission }, ref) => {
  const snapPoints = ['60%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{mission?.title || 'Missão'}</Text>
        <Text style={styles.desc}>{mission?.description || 'Descrição detalhada...'}</Text>
        
        <Text style={styles.sectionTitle}>Requisitos:</Text>
        <Text style={styles.text}>Meta: {mission?.meta}</Text>
        <Text style={styles.text}>Materiais: {mission?.materials?.join(', ')}</Text>
        
        <View style={styles.rewardBox}>
          <Text style={styles.rewardText}>Recompensa: +{mission?.reward} Pontos</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => {}}>
          <Text style={styles.buttonText}>Agendar Entrega</Text>
        </TouchableOpacity>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 8 },
  desc: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 16 },
  sectionTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', marginTop: 16, marginBottom: 8 },
  text: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#0a2e1f', marginBottom: 4 },
  rewardBox: { backgroundColor: '#b7f0d4', padding: 16, borderRadius: 13, marginTop: 16, alignItems: 'center' },
  rewardText: { color: '#0a2e1f', fontFamily: 'Sora-Bold', fontSize: 16 },
  button: { backgroundColor: '#27c97a', padding: 16, borderRadius: 18, alignItems: 'center', marginTop: 24 },
  buttonText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 16 },
});

export default MissionDetailSheet;
