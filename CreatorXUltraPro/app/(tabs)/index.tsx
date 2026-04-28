// CreatorX Ultra Pro - Feed Tab Screen (Level 1)
import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  TextInput,
  Pressable,
  RefreshControl,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
  FadeOut,
  SlideInUp,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useVideos } from '../../src/hooks';
import { LayoutConstants, AnimationConfig, formatNumber, mockVideos } from '../../src/constants';
import { Video } from '../../src/types';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function FeedScreen() {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const { videos, isLoading, isRefreshing, refresh, loadMore } = useVideos(10);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAI, setShowAI] = useState(false);

  const handleVideoPress = async (video: Video) => {
    await medium();
    router.push(`/feed/video/${video.id}`);
  };

  const handleLike = async () => {
    await light();
  };

  const handleComment = async () => {
    await light();
  };

  const handleShare = async () => {
    await light();
  };

  const handleProfile = async () => {
    await light();
    router.push('/feed/profile');
  };

  const handleAIClick = async () => {
    await medium();
    setShowAI(!showAI);
  };

  const renderVideo = ({ item, index }: { item: Video; index: number }) => (
    <View style={[styles.videoContainer, isDark && styles.videoContainerDark]}>
      <Image source={{ uri: item.thumbnail }} style={styles.videoThumbnail} />
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.7)']}
        style={styles.videoGradient}
      />
      <Pressable style={styles.videoPressable} onPress={() => handleVideoPress(item)}>
        <View style={styles.videoInfo}>
          <Pressable onPress={handleProfile} style={styles.creatorInfo}>
            <Image source={{ uri: item.creator.avatar }} style={styles.creatorAvatar} />
            <Text style={styles.creatorName}>@{item.creator.username}</Text>
          </Pressable>
          <Text style={styles.caption} numberOfLines={3}>
            {item.caption}
          </Text>
          <Text style={styles.hashtags}>
            {item.hashtags.map((tag) => `#${tag}`).join(' ')}
          </Text>
        </View>
        <View style={styles.videoActions}>
          <Pressable style={styles.actionButton} onPress={handleLike}>
            <Text style={styles.actionIcon}>❤️</Text>
            <Text style={styles.actionCount}>{formatNumber(item.likes)}</Text>
          </Pressable>
          <Pressable style={styles.actionButton} onPress={handleComment}>
            <Text style={styles.actionIcon}>💬</Text>
            <Text style={styles.actionCount}>{formatNumber(item.comments)}</Text>
          </Pressable>
          <Pressable style={styles.actionButton} onPress={handleShare}>
            <Text style={styles.actionIcon}>📤</Text>
            <Text style={styles.actionCount}>{formatNumber(item.shares)}</Text>
          </Pressable>
        </View>
      </Pressable>
    </View>
  );

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <Animated.FlatList
        data={videos}
        renderItem={renderVideo}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={isDark ? '#FF375F' : '#FF2D55'}
          />
        }
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image
                source={require('../../assets/images/icon.png')}
                style={{ width: 28, height: 28, borderRadius: 8, marginRight: 8 }}
              />
              <Text style={[styles.headerTitle, isDark && styles.textDark]}>
                GoFolio
              </Text>
            </View>
            <Pressable onPress={handleAIClick}>
              <Text style={styles.aiButton}>🤖 AI</Text>
            </Pressable>
          </View>
        }
      />

      {/* Floating AI Button */}
      <Animated.View entering={SlideInUp.duration(500)} style={styles.floatingAI}>
        <Pressable style={[styles.aiFloatingButton, isDark && styles.aiFloatingButtonDark]} onPress={handleAIClick}>
          <Text style={styles.aiIcon}>🤖</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  containerDark: { backgroundColor: '#000000' },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  textDark: { color: '#FFFFFF' },
  aiButton: { fontSize: 16, fontWeight: '600', color: '#FF2D55' },
  videoContainer: { width: SCREEN_WIDTH, height: SCREEN_HEIGHT - 100, backgroundColor: '#1C1C1E' },
  videoContainerDark: { backgroundColor: '#1C1C1E' },
  videoThumbnail: { width: '100%', height: '100%', resizeMode: 'cover' },
  videoGradient: { ...StyleSheet.absoluteFillObject },
  videoPressable: { ...StyleSheet.absoluteFillObject, justifyContent: 'flex-end' },
  videoInfo: { padding: 16, paddingBottom: 80 },
  creatorInfo: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  creatorAvatar: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  creatorName: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  caption: { fontSize: 15, color: '#FFFFFF', marginBottom: 8, lineHeight: 22 },
  hashtags: { fontSize: 14, color: '#FFFFFF', opacity: 0.8 },
  videoActions: { position: 'absolute', right: 12, bottom: 100, alignItems: 'center' },
  actionButton: { alignItems: 'center', marginBottom: 20 },
  actionIcon: { fontSize: 32, marginBottom: 4 },
  actionCount: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  floatingAI: { position: 'absolute', bottom: 100, right: 16 },
  aiFloatingButton: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FF2D55', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 8 },
  aiFloatingButtonDark: { backgroundColor: '#FF375F' },
  aiIcon: { fontSize: 28 },
});