import React, { forwardRef, useCallback, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { BottomSheetModal, BottomSheetBackdrop, BottomSheetFlatList } from '@gorhom/bottom-sheet';

interface Props {
  ticket?: any;
}

const SupportChatSheet = forwardRef<BottomSheetModal, Props>(({ ticket }, ref) => {
  const snapPoints = ['95%'];
  const [mensagem, setMensagem] = useState('');

  const renderBackdrop = useCallback(
    (props: any) => <BottomSheetBackdrop {...props} appearsOnIndex={0} disappearsOnIndex={-1} />,
    []
  );

  const handleSend = () => {
    // support.sendMessage(...)
    setMensagem('');
  };

  const renderItem = ({ item }: { item: any }) => {
    const isUser = item.author === 'user';
    return (
      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleSupport]}>
        <Text style={[styles.msgText, isUser ? styles.msgTextUser : styles.msgTextSupport]}>{item.text}</Text>
      </View>
    );
  };

  return (
    <BottomSheetModal ref={ref} snapPoints={snapPoints} backdropComponent={renderBackdrop} handleIndicatorStyle={styles.handle}>
      <View style={styles.container}>
        <Text style={styles.title}>{ticket?.assunto || 'Chat de Suporte'}</Text>
        <BottomSheetFlatList
          data={ticket?.messages || []}
          keyExtractor={(i: any, index) => index.toString()}
          renderItem={renderItem}
          inverted
          contentContainerStyle={{ paddingVertical: 16 }}
        />
        <View style={styles.inputContainer}>
          <TextInput style={styles.input} placeholder="Digite sua mensagem..." value={mensagem} onChangeText={setMensagem} />
          <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
            <Text style={styles.sendBtnText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  container: { padding: 24, backgroundColor: '#f7f4ef', flex: 1 },
  handle: { backgroundColor: '#b7f0d4' },
  title: { fontFamily: 'PlayfairDisplay-Bold', fontSize: 20, color: '#0a2e1f', marginBottom: 8, textAlign: 'center' },
  bubble: { padding: 12, borderRadius: 16, marginBottom: 8, maxWidth: '80%' },
  bubbleUser: { backgroundColor: '#27c97a', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubbleSupport: { backgroundColor: '#e2e8f0', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  msgText: { fontFamily: 'Sora-Regular', fontSize: 14 },
  msgTextUser: { color: '#fff' },
  msgTextSupport: { color: '#0a2e1f' },
  inputContainer: { flexDirection: 'row', gap: 8, marginTop: 8 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 18, paddingHorizontal: 16, paddingVertical: 12, borderWidth: 1, borderColor: '#b7f0d4' },
  sendBtn: { backgroundColor: '#1976a8', borderRadius: 18, justifyContent: 'center', paddingHorizontal: 16 },
  sendBtnText: { color: '#fff', fontFamily: 'Sora-Bold' },
});

export default SupportChatSheet;
