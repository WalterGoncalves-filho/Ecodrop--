import React, { forwardRef, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { vouchers } from '@/services/vouchers';

interface Props {
  parceiro?: any;
}

const BenefitsSheet = forwardRef<BottomSheetModal, Props>(({ parceiro }, ref) => {
  const snapPoints = ['70%'];

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleRedeem = (benefit: any) => {
    Alert.alert('Resgatar Benefício', `Deseja usar ${benefit.custo} pontos VoucherVerde para resgatar este benefício?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Resgatar', onPress: () => vouchers.usarVoucher(benefit.id) }
    ]);
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.titulo}</Text>
      <Text style={styles.cardDesc}>{item.descricao}</Text>
      <Text style={styles.cardInfo}>Custo: {item.custo} pontos</Text>
      <TouchableOpacity style={styles.button} onPress={() => handleRedeem(item)}>
        <Text style={styles.buttonText}>Resgatar</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <View style={styles.container}>
        <Text style={styles.title}>Benefícios de {parceiro?.nome || 'Parceiro'}</Text>
        <BottomSheetFlatList
          data={parceiro?.benefits || []}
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
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12, shadowColor: '#0a2e1f', shadowOpacity: 0.13, shadowRadius: 10, elevation: 3 },
  cardTitle: { fontFamily: 'Sora-Bold', fontSize: 16, color: '#145c3a', marginBottom: 4 },
  cardDesc: { fontFamily: 'Sora-Regular', fontSize: 14, color: '#6b7280', marginBottom: 8 },
  cardInfo: { fontFamily: 'Sora-SemiBold', fontSize: 12, color: '#a0522d', marginBottom: 12 },
  button: { backgroundColor: '#27c97a', padding: 12, borderRadius: 13, alignItems: 'center' },
  buttonText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 14 },
});

export default BenefitsSheet;
