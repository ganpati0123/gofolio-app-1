// CreatorX Ultra Pro - Neumorphic Button Component

import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, AnimationConfig } from '../../constants';

interface NeumorphicButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const NeumorphicButton: React.FC<NeumorphicButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  style,
  textStyle,
}) => {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = async () => {
    await medium();
    scale.value = withSpring(0.95, AnimationConfig.spring);
    pressed.value = withTiming(1, { duration: AnimationConfig.fast });
  };

  const handlePressOut = async () => {
    await light();
    scale.value = withSpring(1, AnimationConfig.spring);
    pressed.value = withTiming(0, { duration: AnimationConfig.fast });
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      onPress();
    }
  };

  const getBackgroundColor = () => {
    if (disabled) return isDark ? '#2C2C2E' : '#E5E5EA';
    switch (variant) {
      case 'primary':
        return isDark ? '#FF375F' : '#FF2D55';
      case 'secondary':
        return isDark ? '#5E5CE6' : '#5856D6';
      case 'danger':
        return isDark ? '#FF453A' : '#FF3B30';
      case 'ghost':
        return 'transparent';
      default:
        return isDark ? '#FF375F' : '#FF2D55';
    }
  };

  const getTextColor = () => {
    if (disabled) return '#8E8E93';
    if (variant === 'ghost') return isDark ? '#FFFFFF' : '#000000';
    return '#FFFFFF';
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case 'small':
        return { paddingVertical: 8, paddingHorizontal: 16 };
      case 'large':
        return { paddingVertical: 18, paddingHorizontal: 32 };
      default:
        return { paddingVertical: 14, paddingHorizontal: 24 };
    }
  };

  const getTextSize = (): TextStyle => {
    switch (size) {
      case 'small':
        return { fontSize: 14 };
      case 'large':
        return { fontSize: 18 };
      default:
        return { fontSize: 16 };
    }
  };

  return (
    <AnimatedPressable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled || loading}
      style={[
        styles.button,
        getSizeStyles(),
        {
          backgroundColor: getBackgroundColor(),
          shadowColor: isDark ? '#000000' : '#BEBEBE',
        },
        variant !== 'ghost' && styles.neumorphic,
        style,
        animatedStyle,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text
            style={[
              styles.text,
              getTextSize(),
              { color: getTextColor() },
              icon && styles.textWithIcon,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: LayoutConstants.borderRadius.large,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  neumorphic: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  text: {
    fontWeight: '600',
  },
  textWithIcon: {
    marginLeft: 8,
  },
});