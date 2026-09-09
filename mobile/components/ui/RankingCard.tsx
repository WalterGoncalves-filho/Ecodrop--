import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Radius } from '@/constants/theme';
import { getEloInfo } from '@/constants/ranks';

interface RankingCardProps {
  posicao: number;
  nome: string;
  elo: number;
  xpMensal: number;
  entregasMensal: number;
  isCurrentUser?: boolean;
  isTopThree?: boolean;
}

const TOP_COLORS = ['#FFD700', '#C0C0C0', '#CD7F32']; // ouro, prata, bronze

export function RankingCard({
  posicao,
  nome,
  elo,
  xpMensal,
  entregasMensal,
  isCurrentUser = false,
  isTopThree = false,
}: RankingCardProps) {
  const eloInfo = getEloInfo(elo);
  const topColor = isTopThree && posicao <= 3 ? TOP_COLORS[posicao - 1] : undefined;

  return (
    <View
      style={[
        styles.card,
        isCurrentUser && styles.currentUser,
        isTopThree && { borderLeftWidth: 4, borderLeftColor: topColor },
      ]}
    >
      <View style={styles.positionWrap}>
        <Text
          style={[
            styles.position,
            isTopThree && { color: topColor, fontSize: 20 },
          ]}
        >
          #{posicao}
        </Text>
      </View>

      <View style={styles.infoWrap}>
        <View style={styles.nameRow}>
          <Text style={styles.eloIcon}>{eloInfo?.icone ?? '🌱'}</Text>
          <Text style={styles.nome} numberOfLines={1}>
            {nome}
          </Text>
          {isCurrentUser && (
            <View style={styles.youBadge}>
              <Text style={styles.youText}>Você</Text>
            </View>
          )}
        </View>
        <Text style={styles.eloName}>{eloInfo?.nome ?? 'Semente'}</Text>
      </View>

      <View style={styles.statsWrap}>
        <Text style={styles.statValue}>{xpMensal}</Text>
        <Text style={styles.statLabel}>XP</Text>
        <Text style={styles.statValue}>{entregasMensal}</Text>
        <Text style={styles.statLabel}>entregas</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.branco,
    borderRadius: Radius.card,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: Colors.g1,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  currentUser: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1.5,
    borderColor: Colors.gv,
  },
  positionWrap: {
    width: 44,
    alignItems: 'center',
  },
  position: {
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 16,
    color: Colors.g1,
  },
  infoWrap: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eloIcon: {
    fontSize: 16,
  },
  nome: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 13,
    color: Colors.g1,
    flex: 1,
  },
  youBadge: {
    backgroundColor: Colors.gv,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: Radius.pill,
  },
  youText: {
    fontFamily: 'Sora_700Bold',
    fontSize: 9,
    color: Colors.branco,
    textTransform: 'uppercase',
  },
  eloName: {
    fontFamily: 'Sora_400Regular',
    fontSize: 11,
    color: Colors.cinza,
    marginTop: 2,
  },
  statsWrap: {
    alignItems: 'flex-end',
  },
  statValue: {
    fontFamily: 'Sora_700Bold',
    fontSize: 13,
    color: Colors.g2,
  },
  statLabel: {
    fontFamily: 'Sora_400Regular',
    fontSize: 9,
    color: Colors.cinza,
    marginBottom: 2,
  },
});

export default RankingCard;
