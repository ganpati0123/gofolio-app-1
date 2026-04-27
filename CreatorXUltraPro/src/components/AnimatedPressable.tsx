// CreatorX Ultra Pro - Animated Pressable Component

import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useHaptics } from '../../hooks';
import { AnimationConfig } from '../../constants';

interface AnimatedPressableProps {
  children: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
  scale?: number;
  disabled?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AnimatedPressableComponent: React.FC<AnimatedPressableProps> = ({
  children,
  onPress,
  style,
  scale: initialScale = 0.97,
  disabled = false,
}) => {
  const { light, medium } = useHaptics();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = async () => {
    if (disabled) return;
    await medium();
    scale.value = withSpring(initialScale, AnimationConfig.spring);
    opacity.value = withTiming(0.8, { duration: AnimationConfig.fast });
  };

  const handlePressOut = async () => {
    if (disabled) return;
    await light();
    scale.value = withSpring(1, AnimationConfig.spring);
    opacity.value = withTiming(1, { duration: AnimationConfig.fast });
  };

  const handlePress = () => {
    if (!disabled) {
      onPress();
    }
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled}
      style={[styles.pressable, style, animatedStyle]}
    >
      {children}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  pressable: {},
});

export default AnimatedPressableComponent;