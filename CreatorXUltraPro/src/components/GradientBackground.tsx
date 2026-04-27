// CreatorX Ultra Pro - Gradient Background Component

import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDarkMode } from '../../hooks';
import { PrimaryGradient, SecondaryGradient, SuccessGradient, PremiumGradient } from '../../constants';

interface GradientBackgroundProps {
  children: React.ReactNode;
  gradients?: string[];
  style?: ViewStyle;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  gradients = PrimaryGradient,
  style,
}) => {
  const { isDark } = useDarkMode();
  const colors = isDark 
    ? [gradients[0] + '40', gradients[1] + '20', 'transparent']
    : [gradients[0], [gradients[1], 'transparent'];

  return (
    <LinearGradient
      colors={colors as any}
      style={[styles.gradient, style]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
});

export default GradientBackground;