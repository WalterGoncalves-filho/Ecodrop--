import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
  withDelay,
} from 'react-native-reanimated';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import { getLevelInfo, getProgress, LEVELS } from '@/constants/levels';

interface LevelBarProps {
  nivel: number;
  xpTotal: number;
  progresso?: number;
  showBonus?: boolean;
}

export function LevelBar({ nivel, xpTotal, progresso, showBonus = true }: LevelBarProps) {
  const levelInfo = getLevelInfo(xpTotal);
  const progressPercent = progresso ?? (getProgress(xpTotal).percentage / 100);
  const progressWidth = useSharedValue(0);

  React.useEffect(() => {
    progressWidth.value = withDelay(300, withTiming(progressPercent, { duration: 800 }));
  }, [progressPercent]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    width: `${Math.min(progressWidth.value * 100, 100)}%`,
  }));

  const isMaxLevel = nivel >= 5;
  const nextLevel = LEVELS.find((l) => l.level === nivel + 1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.levelInfo}>
          <Text style={styles.levelIcon}>
            {nivel === 1 ? '🌱' : nivel === 2 ? '🌿' : nivel === 3 ? '🌳' : nivel === 4 ? '🛡️' : '🦸'}
          </Text>
          <View>
            <Text style={styles.levelName}>{levelInfo.name}</Text>
            <Text style={styles.levelLabel}>Nível {nivel}</Text>
          </View>
        </View>
        {showBonus && (
          <View style={styles.bonusBadge}>
            <Text style={styles.bonusText}>
              {levelInfo.bonus > 0 ? `+${(levelInfo.bonus * 100).toFixed(0)}% bônus` : 'Sem bônus'}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.barContainer}>
        <Animated.View style={[styles.barFill, animatedBarStyle]} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.xpText}>{xpTotal} XP</Text>
        {!isMaxLevel && nextLevel ? (
          <Text style={styles.nextText}>
            Próximo: {nextLevel.minXp} XP ({nextLevel.name})
          </Text>
        ) : (
          <Text style={styles.nextText}>Nível máximo! 🏆</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.branco,
    borderRadius: Radius.card,
    padding: Spacing.md,
    shadowColor: Colors.g1,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  levelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  levelIcon: {
    fontSize: 28,
  },
  levelName: {
    fontFamily: 'Sora_700Bold',
    fontSize: 14,
    color: Colors.g1,
  },
  levelLabel: {
    fontFamily: 'Sora_400Regular',
    fontSize: 11,
    color: Colors.cinza,
  },
  bonusBadge: {
    backgroundColor: Colors.gl,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: Radius.pill,
  },
  bonusText: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 11,
    color: Colors.g2,
  },
  barContainer: {
    height: 10,
    backgroundColor: '#E5E7EB',
    borderRadius: 5,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.gv,
    borderRadius: 5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.xs,
  },
  xpText: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 11,
    color: Colors.g3,
  },
  nextText: {
    fontFamily: 'Sora_400Regular',
    fontSize: 11,
    color: Colors.cinza,
  },
});

export default LevelBar;
