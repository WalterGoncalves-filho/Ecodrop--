import React, { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { Colors, Spacing } from '@/constants/theme';

export default function OfflineBanner() {
  const { isConnected } = useNetworkStatus();
  const translateY = useSharedValue(-60);

  useEffect(() => {
    if (!isConnected) {
      translateY.value = withTiming(0, { duration: 300 });
    } else {
      translateY.value = withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(-60, { duration: 300 })
      );
    }
  }, [isConnected]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (isConnected) return null;

  return (
    <Animated.View style={[styles.banner, animatedStyle]}>
      <Text style={styles.text}>📡 Sem conexão — Dados em cache</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F59E0B',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    zIndex: 100,
    alignItems: 'center',
  },
  text: {
    fontFamily: 'Sora_600SemiBold',
    fontSize: 12,
    color: Colors.branco,
  },
});
