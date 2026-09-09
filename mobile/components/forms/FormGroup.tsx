import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Colors, Spacing, Radius } from '@/constants/theme';

interface FormGroupProps extends TextInputProps {
  label: string;
  error?: string;
}

export function FormGroup({ label, error, style, ...inputProps }: FormGroupProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          error && styles.inputError,
          inputProps.multiline && styles.inputMultiline,
          style,
        ]}
        placeholderTextColor={Colors.cinza}
        onFocus={(e) => {
          setIsFocused(true);
          inputProps.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          inputProps.onBlur?.(e);
        }}
        {...inputProps}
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
  inputMultiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  error: {
    fontFamily: 'Sora_400Regular',
    fontSize: 11,
    color: Colors.erro,
    marginTop: Spacing.xs,
  },
});

export default FormGroup;
