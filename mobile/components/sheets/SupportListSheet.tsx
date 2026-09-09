import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';

interface Props {
  onNewTicket?: () => void;
  onOpenChat?: (ticket: any) => void;
  tickets?: any[];
}

const SupportListSheet = forwardRef<BottomSheetModal, Props>(({ onNewTicket, onOpenChat, tickets = [] }, ref) => {
  const snapPoints = ['85%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} onPress={() => onOpenChat?.(item)}>
      <Text style={styles.cardTitle}>{item.assunto}</Text>
      <View style={styles.badges}>
        <Text style={styles.badge}>{item.status}</Text>
        <Text style={[styles.badge, styles.badgePriority]}>{item.prioridade}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Meus Tickets</Text>
          <TouchableOpacity style={styles.newBtn} onPress={onNewTicket}>
            <Text style={styles.newBtnText}>+ Novo Ticket</Text>
          </TouchableOpacity>
        </View>
        <BottomSheetFlatList
          data={tickets}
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f' },
  newBtn: { backgroundColor: '#1976a8', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 13 },
  newBtnText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 14 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12 },
  cardTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', marginBottom: 8 },
  badges: { flexDirection: 'row', gap: 8 },
  badge: { backgroundColor: '#e2e8f0', color: '#6b7280', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, fontSize: 12, fontFamily: 'Sora-SemiBold' },
  badgePriority: { backgroundColor: '#fed7d7', color: '#e53e3e' },
});

export default SupportListSheet;
