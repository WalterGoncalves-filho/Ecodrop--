import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';

const ScheduleSheet = forwardRef<BottomSheetModal>((props, ref) => {
  const snapPoints = ['75%'];
  const [ponto, setPonto] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState<'manhã' | 'tarde' | null>(null);
  const [observacoes, setObservacoes] = useState('');
  const [loading, setLoading] = useState(false);

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleSubmit = async () => {
    setLoading(true);
    // coleta.criarAgendamento(...)
    setLoading(false);
    (ref as any)?.current?.dismiss();
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Novo Agendamento</Text>
        <TextInput style={styles.input} placeholder="Ponto de Coleta" value={ponto} onChangeText={setPonto} />
        
        <Text style={styles.subtitle}>Data</Text>
        <TextInput style={styles.input} placeholder="Selecione a data (ex: Amanhã)" value={date} onChangeText={setDate} />
        
        <Text style={styles.subtitle}>Período</Text>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.timeBtn, time === 'manhã' && styles.timeBtnActive]} onPress={() => setTime('manhã')}>
            <Text style={[styles.timeText, time === 'manhã' && styles.timeTextActive]}>Manhã (08h-12h)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.timeBtn, time === 'tarde' && styles.timeBtnActive]} onPress={() => setTime('tarde')}>
            <Text style={[styles.timeText, time === 'tarde' && styles.timeTextActive]}>Tarde (13h-17h)</Text>
          </TouchableOpacity>
        </View>

        <TextInput style={[styles.input, { height: 80, textAlignVertical: 'top', marginTop: 16 }]} placeholder="Observações" value={observacoes} onChangeText={setObservacoes} multiline />
        
        <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
          <Text style={styles.buttonText}>{loading ? 'Agendando...' : 'Confirmar Agendamento'}</Text>
        </TouchableOpacity>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flexGrow: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 24, color: '#0a2e1f', marginBottom: 16 },
  subtitle: { fontFamily: 'Sora-SemiBold', fontSize: 16, color: '#145c3a', marginBottom: 8 },
  input: { backgroundColor: '#fff', borderRadius: 13, padding: 12, marginBottom: 16, borderColor: '#b7f0d4', borderWidth: 1, color: '#0a2e1f', fontFamily: 'Sora-Regular' },
  row: { flexDirection: 'row', gap: 16 },
  timeBtn: { flex: 1, padding: 12, borderRadius: 13, borderWidth: 1, borderColor: '#b7f0d4', alignItems: 'center', backgroundColor: '#fff' },
  timeBtnActive: { backgroundColor: '#27c97a', borderColor: '#27c97a' },
  timeText: { fontFamily: 'Sora-Regular', color: '#0a2e1f' },
  timeTextActive: { color: '#fff', fontFamily: 'Sora-Bold' },
  button: { backgroundColor: '#27c97a', padding: 16, borderRadius: 18, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#fff', fontFamily: 'Sora-Bold', fontSize: 16 },
});

export default ScheduleSheet;
