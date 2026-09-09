import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

type BadgeVariant =
  | 'pending_confirmation'
  | 'confirmed'
  | 'rejected'
  | 'cancelled'
  | 'open'
  | 'in_progress'
  | 'resolved'
  | 'completed'
  | 'scheduled'
  | 'checked_in'
  | 'missed'
  | 'low'
  | 'medium'
  | 'high';

interface BadgeProps {
  text: string;
  variant: BadgeVariant;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

const VARIANT_COLORS: Record<BadgeVariant, { bg: string; text: string }> = {
  // Status de entrega/ticket
  pending_confirmation: { bg: '#FEF3C7', text: '#92400E' },
  confirmed: { bg: '#D1FAE5', text: '#065F46' },
  rejected: { bg: '#FEE2E2', text: '#991B1B' },
  cancelled: { bg: '#F3F4F6', text: '#6B7280' },
  open: { bg: '#DBEAFE', text: '#1E40AF' },
  in_progress: { bg: '#FEF3C7', text: '#92400E' },
  resolved: { bg: '#D1FAE5', text: '#065F46' },
  completed: { bg: '#D1FAE5', text: '#065F46' },
  // Status de agendamento
  scheduled: { bg: '#DBEAFE', text: '#1E40AF' },
  checked_in: { bg: '#FEF3C7', text: '#92400E' },
  missed: { bg: '#FEE2E2', text: '#991B1B' },
  // Prioridade
  low: { bg: '#DBEAFE', text: '#1E40AF' },
  medium: { bg: '#FEF3C7', text: '#92400E' },
  high: { bg: '#FEE2E2', text: '#991B1B' },
};

const VARIANT_LABELS: Record<string, string> = {
  pending_confirmation: 'Pendente',
  confirmed: 'Confirmado',
  rejected: 'Rejeitado',
  cancelled: 'Cancelado',
  open: 'Aberto',
  in_progress: 'Em andamento',
  resolved: 'Resolvido',
  completed: 'Concluído',
  scheduled: 'Agendado',
  checked_in: 'Check-in',
  missed: 'Não compareceu',
  low: 'Baixa',
  medium: 'Média',
  high: 'Alta',
};

export function Badge({ text, variant, size = 'sm', style }: BadgeProps) {
  const colors = VARIANT_COLORS[variant] || VARIANT_COLORS.open;
  const label = text || VARIANT_LABELS[variant] || variant;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: colors.bg },
        size === 'md' && styles.badgeMd,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: colors.text },
          size === 'md' && styles.textMd,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  badgeMd: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  text: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  textMd: {
    fontSize: 12,
  },
});

export default Badge;
