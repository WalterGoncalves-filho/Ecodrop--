import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaskedTextInput } from 'react-native-mask-text';
import { Colors, Spacing, Radius } from '@/constants/theme';

interface MaskedInputProps {
  label: string;
  mask: string;
  value?: string;
  onChangeText?: (text: string, rawValue: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  error?: string;
}

export function MaskedInput({
  label,
  mask,
  value = '',
  onChangeText,
  placeholder,
  keyboardType = 'numeric',
  error,
}: MaskedInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <MaskedTextInput
        mask={mask}
        value={value}
        onChangeText={(text, rawText) => onChangeText?.(text, rawText)}
        placeholder={placeholder}
        placeholderTextColor={Colors.cinza}
        keyboardType={keyboardType}
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          error && styles.inputError,
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontFamily: 'Sora_700Bold',
    fontSize: 11,
    color: Colors.cinza,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  input: {
    fontFamily: 'Sora_400Regular',
    fontSize: 15,
    color: Colors.g1,
    backgroundColor: Colors.branco,
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
  },
  inputFocused: {
    borderColor: Colors.gv,
    shadowColor: Colors.gv,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  inputError: {
    borderColor: Colors.erro,
  },
  error: {
    fontFamily: 'Sora_400Regular',
    fontSize: 11,
    color: Colors.erro,
    marginTop: Spacing.xs,
  },
});

export default MaskedInput;
