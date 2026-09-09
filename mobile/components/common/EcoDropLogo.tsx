import React from 'react';
import { Image, StyleSheet, ImageStyle, StyleProp } from 'react-native';

interface EcoDropLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  style?: StyleProp<ImageStyle>;
}

const SIZE_MAP = {
  sm: { width: 80, height: 53 },
  md: { width: 140, height: 93 },
  lg: { width: 200, height: 133 },
  xl: { width: 280, height: 187 },
};

export default function EcoDropLogo({ size = 'md', style }: EcoDropLogoProps) {
  const dimensions = SIZE_MAP[size];

  return (
    <Image
      source={require('@/assets/icon.png')}
      style={[
        {
          width: dimensions.width,
          height: dimensions.height,
          resizeMode: 'contain',
        },
        style,
      ]}
    />
  );
}
