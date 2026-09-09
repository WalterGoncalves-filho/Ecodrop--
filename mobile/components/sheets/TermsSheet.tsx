import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

const TermsSheet = forwardRef<BottomSheetModal>((props, ref) => {
  const snapPoints = ['90%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Termos de Uso</Text>
        <Text style={styles.text}>1. Regras Gerais...</Text>
        <Text style={styles.text}>2. Pontuação VoucherVerde...</Text>
        <Text style={styles.text}>3. Proteção de Dados...</Text>
        <Text style={styles.text}>4. Política Antifraude...</Text>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 16 },
  text: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 12, lineHeight: 20 },
});

export default TermsSheet;
