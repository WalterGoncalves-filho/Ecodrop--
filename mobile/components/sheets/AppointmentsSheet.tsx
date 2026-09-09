import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';

interface Props {
  appointments?: any[];
}

const AppointmentsSheet = forwardRef<BottomSheetModal, Props>(({ appointments = [] }, ref) => {
  const snapPoints = ['80%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleCancel = (id: string) => {
    Alert.alert('Cancelar', 'Deseja realmente cancelar este agendamento?', [
      { text: 'Não', style: 'cancel' },
      { text: 'Sim', onPress: () => {
          // coleta.cancelarAgendamento(id)
        } 
      }
    ]);
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Agendado': return { bg: '#ebf8ff', text: '#1976a8' };
      case 'Confirmado': return { bg: '#c6f6d5', text: '#27c97a' };
      case 'Check-in': return { bg: '#fefcbf', text: '#d69e2e' };
      case 'Concluído': return { bg: '#c6f6d5', text: '#145c3a' };
      case 'Não compareceu': return { bg: '#fed7d7', text: '#e53e3e' };
      default: return { bg: '#e2e8f0', text: '#6b7280' };
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const colors = getStatusColor(item.status);
    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.cardTitle}>{item.pontoName}</Text>
          <View style={[styles.badge, { backgroundColor: colors.bg }]}>
            <Text style={[styles.badgeText, { color: colors.text }]}>{item.status}</Text>
          </View>
        </View>
        <Text style={styles.cardSub}>Data: {item.date} | {item.time}</Text>
        
        {(item.status === 'Agendado' || item.status === 'Confirmado') && (
          <TouchableOpacity style={styles.cancelBtn} onPress={() => handleCancel(item.id)}>
            <Text style={styles.cancelBtnText}>Cancelar</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <View style={styles.container}>
        <Text style={styles.title}>Meus Agendamentos</Text>
        <BottomSheetFlatList
          data={appointments}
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  cardTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', flex: 1 },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontFamily: 'Sora-SemiBold', fontSize: 12 },
  cardSub: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 12 },
  cancelBtn: { alignSelf: 'flex-start' },
  cancelBtnText: { color: '#e53e3e', fontFamily: 'Sora-Bold', fontSize: 14, textDecorationLine: 'underline' },
});

export default AppointmentsSheet;
