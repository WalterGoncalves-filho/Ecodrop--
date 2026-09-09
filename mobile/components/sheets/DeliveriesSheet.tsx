import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';

interface Props {
  onNewDelivery?: () => void;
  deliveries?: any[];
}

const DeliveriesSheet = forwardRef<BottomSheetModal, Props>(({ onNewDelivery, deliveries = [] }, ref) => {
  const snapPoints = ['90%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Protocolo: {item.protocolo}</Text>
      <Text style={styles.cardSub}>Ponto: {item.pontoName}</Text>
      <Text style={styles.badge}>{item.status}</Text>
      <Text style={styles.details}>Materiais: {item.materiais.length}</Text>
      <Text style={styles.points}>+{item.pontos} VV | R$ {item.valor}</Text>
    </View>
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Minhas Entregas</Text>
          <TouchableOpacity style={styles.newBtn} onPress={onNewDelivery}>
            <Text style={styles.newBtnText}>+ Nova</Text>
          </TouchableOpacity>
        </View>
        <BottomSheetFlatList
          data={deliveries}
          keyExtractor={(i) => i.protocolo}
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f' },
  newBtn: { backgroundColor: '#27c97a', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 13 },
  newBtnText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 14 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12 },
  cardTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', marginBottom: 4 },
  cardSub: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 8 },
  badge: { backgroundColor: '#e2e8f0', color: '#6b7280', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, fontSize: 12, fontFamily: 'Sora-SemiBold', alignSelf: 'flex-start', marginBottom: 8 },
  details: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#0a2e1f' },
  points: { fontFamily: 'Sora-Bold', fontSize: 14, color: '#a0522d', marginTop: 4 },
});

export default DeliveriesSheet;
