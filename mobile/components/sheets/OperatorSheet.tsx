import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';

interface Props {
  deliveries?: any[];
  onReview?: (delivery: any) => void;
}

const OperatorSheet = forwardRef<BottomSheetModal, Props>(({ deliveries = [], onReview }, ref) => {
  const snapPoints = ['85%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.protocolo}</Text>
      <Text style={styles.cardSub}>Usuário: {item.userName}</Text>
      <Text style={styles.cardSub}>Data: {item.date}</Text>
      <TouchableOpacity style={styles.button} onPress={() => onReview?.(item)}>
        <Text style={styles.buttonText}>Revisar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <View style={styles.container}>
        <Text style={styles.title}>Entregas Pendentes (Operador)</Text>
        <BottomSheetFlatList
          data={deliveries}
          keyExtractor={(i) => i.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      </View>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flex: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 16 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12, borderWidth: 1, borderColor: '#b7f0d4' },
  cardTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', marginBottom: 4 },
  cardSub: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 8 },
  button: { backgroundColor: '#1976a8', padding: 12, borderRadius: 13, alignItems: 'center' },
  buttonText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 14 },
});

export default OperatorSheet;
