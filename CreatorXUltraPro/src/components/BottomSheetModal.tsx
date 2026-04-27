// CreatorX Ultra Pro - Bottom Sheet Modal Component

import React, { useCallback, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Pressable,
  Dimensions,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { useDarkMode } from '../../hooks';
import { LayoutConstants, AnimationConfig } from '../../constants';
import { BottomSheetOption } from '../../types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface BottomSheetModalProps {
  visible: boolean;
  onClose: () => void;
  options: BottomSheetOption[];
  title?: string;
}

export const BottomSheetModal: React.FC<BottomSheetModalProps> = ({
  visible,
  onClose,
  options,
  title,
}) => {
  const { isDark } = useDarkMode();
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const context = useRef({ y: 0 });
  const [modalVisible, setModalVisible] = useState(visible);

  const scrollTo = useCallback(
    (destination: number) => {
      'worklet';
      translateY.value = withSpring(destination, AnimationConfig.spring);
    },
    [translateY]
  );

  const handleClose = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scrollTo(SCREEN_HEIGHT);
    setTimeout(() => {
      onClose();
    }, 300);
  }, [scrollTo, onClose]);

  const handleOptionPress = useCallback(
    async (option: BottomSheetOption) => {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      option.action();
      handleClose();
    },
    [handleClose]
  );

  React.useEffect(() => {
    if (visible) {
      setModalVisible(true);
      scrollTo(0);
    }
  }, [visible, scrollTo]);

  const rBottomSheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const rBackdropStyle = useAnimatedStyle(() => ({
    opacity: withTiming(visible ? 1 : 0, { duration: AnimationConfig.normal }),
  }));

  const gesture = Gesture.Pan()
    .onStart(() => {
      context.current = { y: translateY.value };
    })
    .onUpdate((event) => {
      translateY.value = event.translationY + context.current.y;
      if (translateY.value > 0) {
        translateY.value = event.translationY + context.current.y;
      }
    })
    .onEnd((event) => {
      if (event.translationY > 100 || event.velocityY > 500) {
        scrollTo(SCREEN_HEIGHT);
        setTimeout(() => {
          onClose();
        }, 300);
      } else {
        scrollTo(0);
      }
    });

  if (!modalVisible && !visible) return null;

  return (
    <Modal transparent visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <Animated.View
          style={[
            styles.backdrop,
            isDark ? styles.backdropDark : styles.backdropLight,
            rBackdropStyle,
          ]}
        >
          <Pressable style={styles.backdropPressable} onPress={handleClose} />
        </Animated.View>

        <GestureDetector gesture={gesture}>
          <Animated.View
            style={[
              styles.bottomSheet,
              isDark ? styles.bottomSheetDark : styles.bottomSheetLight,
              rBottomSheetStyle,
            ]}
          >
            <View style={styles.handleContainer}>
              <View
                style={[
                  styles.handle,
                  isDark ? styles.handleDark : styles.handleLight,
                ]}
              />
            </View>

            {title && (
              <Text
                style={[
                  styles.title,
                  isDark ? styles.textDark : styles.textLight,
                ]}
              >
                {title}
              </Text>
            )}

            <ScrollView style={styles.optionsContainer}>
              {options.map((option) => (
                <Pressable
                  key={option.id}
                  style={[
                    styles.option,
                    isDark ? styles.optionDark : styles.optionLight,
                  ]}
                  onPress={() => handleOptionPress(option)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      option.destructive && styles.destructive,
                      isDark ? styles.textDark : styles.textLight,
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </Animated.View>
        </GestureDetector>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.5,
  },
  backdropDark: {
    backgroundColor: '#000000',
  },
  backdropLight: {
    backgroundColor: '#000000',
  },
  backdropPressable: {
    flex: 1,
  },
  bottomSheet: {
    height: SCREEN_HEIGHT,
    width: '100%',
    position: 'absolute',
    top: SCREEN_HEIGHT,
    borderTopLeftRadius: LayoutConstants.borderRadius.xlarge,
    borderTopRightRadius: LayoutConstants.borderRadius.xlarge,
    paddingHorizontal: LayoutConstants.screenPadding,
  },
  bottomSheetDark: {
    backgroundColor: '#1C1C1E',
  },
  bottomSheetLight: {
    backgroundColor: '#FFFFFF',
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  handleDark: {
    backgroundColor: '#38383A',
  },
  handleLight: {
    backgroundColor: '#E5E5EA',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
  },
  textDark: {
    color: '#FFFFFF',
  },
  textLight: {
    color: '#000000',
  },
  optionsContainer: {
    flex: 1,
  },
  option: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: LayoutConstants.borderRadius.medium,
    marginBottom: 8,
  },
  optionDark: {
    backgroundColor: '#2C2C2E',
  },
  optionLight: {
    backgroundColor: '#F2F2F7',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
  },
  destructive: {
    color: '#FF3B30',
  },
});

export default BottomSheetModal;