// CreatorX Ultra Pro - Video Card Component

import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, AnimationConfig, formatNumber } from '../../constants';
import { Video } from '../../types';

interface VideoCardProps {
  video: Video;
  onPress: () => void;
  onLike?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  video,
  onPress,
  onLike,
  onComment,
  onShare,
}) => {
  const { isDark } = useDarkMode();
  const { light, medium, heavy } = useHaptics();

  const handlePress = async () => {
    await medium();
    onPress();
  };

  const handleLike = async () => {
    await light();
    onLike?.();
  };

  const handleComment = async () => {
    await light();
    onComment?.();
  };

  const handleShare = async () => {
    await light();
    onShare?.();
  };

  return (
    <Pressable style={[styles.container, isDark && styles.containerDark]} onPress={handlePress}>
      <Image source={{ uri: video.thumbnail }} style={styles.thumbnail} />
      <View style={styles.overlay}>
        <View style={styles.statsContainer}>
          <Text style={styles.statText}>❤️ {formatNumber(video.likes)}</Text>
          <Text style={styles.statText}>💬 {formatNumber(video.comments)}</Text>
          <Text style={styles.statText}>📤 {formatNumber(video.shares)}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 9/16,
    borderRadius: LayoutConstants.borderRadius.medium,
    overflow: 'hidden',
    backgroundColor: '#F2F2F7',
  },
  containerDark: {
    backgroundColor: '#2C2C2E',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});

export default VideoCard;
