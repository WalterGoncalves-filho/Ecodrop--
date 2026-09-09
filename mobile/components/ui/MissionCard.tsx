import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  withDelay,
} from 'react-native-reanimated';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';

interface MissionCardProps {
  mission: {
    id: number;
    titulo: string;
    descricao?: string;
    tipo: string;
    meta_quantidade: number;
    recompensa_tipo: string;
    recompensa_valor: number;
    progresso_atual?: number;
    percentual?: number;
    concluida?: boolean;
  };
  onPress?: () => void;
}

export function MissionCard({ mission, onPress }: MissionCardProps) {
  const percent = mission.percentual ?? (mission.progresso_atual ?? 0) / mission.meta_quantidade;
  const progressWidth = useSharedValue(0);

  React.useEffect(() => {
    progressWidth.value = withDelay(200, withTiming(Math.min(percent, 1), { duration: 600 }));
  }, [percent]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value * 100}%`,
  }));

  const icon =
    mission.tipo === 'material_count'
      ? '♻️'
      : mission.tipo === 'material_weight'
      ? '⚖️'
      : '🎯';

  return (
    <Animated.View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.titleWrap}>
          <Text style={styles.title} numberOfLines={2}>
            {mission.titulo}
          </Text>
        </View>
        <View style={styles.rewardBadge}>
          <Text style={styles.rewardText}>
            +{mission.recompensa_valor} pts
          </Text>
        </View>
      </View>

      <View style={styles.barContainer}>
        <Animated.View
          style={[
            styles.barFill,
            animatedStyle,
            mission.concluida && styles.barCompleted,
          ]}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.progressText}>
          {mission.progresso_atual ?? 0}/{mission.meta_quantidade}
          {mission.tipo === 'material_weight' ? ' kg' : ' un'}
        </Text>
        <Text style={styles.percentText}>
          {mission.concluida ? '✅ Concluída' : `${(percent * 100).toFixed(0)}%`}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.branco,
    borderRadius: Radius.card,
    padding: Spacing.md,
    shadowColor: Colors.g1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: Spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  icon: {
    fontSize: 24,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 13,
    color: Colors.g1,
  },
  rewardBadge: {
    backgroundColor: Colors.gl,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  rewardText: {
    fontFamily: 'Sora_700Bold',
    fontSize: 11,
    color: Colors.g2,
  },
  barContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.gv,
    borderRadius: 4,
  },
  barCompleted: {
    backgroundColor: Colors.g3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  progressText: {
    fontFamily: 'Sora_500Medium',
    fontSize: 11,
    color: Colors.cinza,
  },
  percentText: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 11,
    color: Colors.gv,
  },
});

export default MissionCard;
