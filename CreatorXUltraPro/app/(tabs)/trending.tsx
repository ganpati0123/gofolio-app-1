// CreatorX Ultra Pro - Trending Tab Screen (Level 1)
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, RefreshControl, FlatList, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useHashtags, useChallenges, useTrendingCreators } from '../../src/hooks';
import { LayoutConstants, formatNumber } from '../../src/constants';

export default function TrendingScreen() {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();
  const router = useRouter();
  const { hashtags, isRefreshing, refresh } = useHashtags();
  const { challenges, isLoading: challengesLoading } = useChallenges();
  const { creators, isLoading: creatorsLoading } = useTrendingCreators();

  const handleHashtagPress = async (tag: string) => {
    await light();
    router.push(`/trending/hashtag/${tag}`);
  };

  const handleChallengePress = async (id: string) => {
    await light();
    router.push(`/trending/challenge/${id}`);
  };

  const handleCreatorPress = async (username: string) => {
    await light();
    router.push(`/trending/creator/${username}`);
  };

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]} showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={refresh} tintColor={isDark ? '#FF375F' : '#FF2D55'} />}
    >
      <View style={styles.header}>
        <Text style={[styles.title, isDark && styles.textDark]}>Trending</Text>
        <Text style={[styles.subtitle, isDark && styles.textSecondary]}>Discover what's hot</Text>
      </View>

      {/* Hashtags Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Trending Hashtags</Text>
        {hashtags.map((hashtag) => (
          <Pressable key={hashtag.id} style={[styles.hashtagCard, isDark && styles.cardDark]} onPress={() => handleHashtagPress(hashtag.tag)}>
            <View style={styles.rankBadge}><Text style={styles.rankText}>#{hashtag.rank}</Text></View>
            <View style={styles.hashtagInfo}>
              <Text style={[styles.hashtagTag, isDark && styles.textDark]}>#{hashtag.tag}</Text>
              <Text style={[styles.hashtagStats, isDark && styles.textSecondary]}>{formatNumber(hashtag.videos)} videos · {formatNumber(hashtag.views)} views</Text>
            </View>
            {hashtag.isFollowing && <View style={styles.followingBadge}><Text style={styles.followingText}>Following</Text></View>}
          </Pressable>
        ))}
      </View>

      {/* Challenges Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Challenges</Text>
        {challenges.map((challenge) => (
          <Pressable key={challenge.id} style={[styles.challengeCard, isDark && styles.cardDark]} onPress={() => handleChallengePress(challenge.id)}>
            <Image source={{ uri: challenge.banner }} style={styles.challengeBanner} />
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.challengeGradient}>
              <Text style={styles.challengeName}>{challenge.name}</Text>
              <Text style={styles.challengeDesc}>{challenge.description}</Text>
              <View style={styles.challengeFooter}>
                <Text style={styles.challengeStats}>{formatNumber(challenge.videos)} videos</Text>
                {challenge.isParticipated && <View style={styles.joinedBadge}><Text style={styles.joinedText}>Joined</Text></View>}
              </View>
            </LinearGradient>
          </Pressable>
        ))}
      </View>

      {/* Top Creators Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Top Creators</Text>
        {creators.slice(0, 5).map((item) => (
          <Pressable key={item.id} style={[styles.creatorCard, isDark && styles.cardDark]} onPress={() => handleCreatorPress(item.creator.username)}>
            <View style={styles.creatorRank}><Text style={[styles.creatorRankText, isDark && styles.textDark]}>{item.rank}</Text></View>
            <Image source={{ uri: item.creator.avatar }} style={styles.creatorAvatar} />
            <View style={styles.creatorInfo}>
              <Text style={[styles.creatorName, isDark && styles.textDark]}>{item.creator.displayName}</Text>
              <Text style={[styles.creatorUsername, isDark && styles.textSecondary]}>@{item.creator.username}</Text>
              <Text style={[styles.creatorStats, isDark && styles.textSecondary]}>{formatNumber(item.creator.followers)} followers · +{item.growth}% this week</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  containerDark: { backgroundColor: '#000000' },
  header: { padding: 20, paddingTop: 60 },
  title: { fontSize: 32, fontWeight: '700', color: '#000000' },
  subtitle: { fontSize: 16, color: '#8E8E93', marginTop: 4 },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  section: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#000000', marginBottom: 16 },
  cardDark: { backgroundColor: '#1C1C1E' },
  hashtagCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 12 },
  rankBadge: { width: 36, alignItems: 'center' },
  rankText: { fontSize: 18, fontWeight: '700', color: '#FF2D55' },
  hashtagInfo: { flex: 1, marginLeft: 12 },
  hashtagTag: { fontSize: 16, fontWeight: '600', color: '#000000' },
  hashtagStats: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  followingBadge: { backgroundColor: '#34C759', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  followingText: { fontSize: 12, color: '#FFFFFF', fontWeight: '600' },
  challengeCard: { borderRadius: 16, overflow: 'hidden', marginBottom: 16 },
  challengeBanner: { width: '100%', height: 160, resizeMode: 'cover' },
  challengeGradient: { padding: 16, marginTop: -80 },
  challengeName: { fontSize: 18, fontWeight: '600', color: '#FFFFFF' },
  challengeDesc: { fontSize: 14, color: '#FFFFFF', opacity: 0.8, marginTop: 4 },
  challengeFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 12 },
  challengeStats: { fontSize: 13, color: '#FFFFFF' },
  joinedBadge: { backgroundColor: '#34C759', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 8 },
  joinedText: { fontSize: 12, color: '#FFFFFF', fontWeight: '600' },
  creatorCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 12, marginBottom: 12 },
  creatorRank: { width: 30, alignItems: 'center' },
  creatorRankText: { fontSize: 18, fontWeight: '600', color: '#000000' },
  creatorAvatar: { width: 56, height: 56, borderRadius: 28, marginLeft: 8 },
  creatorInfo: { flex: 1, marginLeft: 12 },
  creatorName: { fontSize: 16, fontWeight: '600', color: '#000000' },
  creatorUsername: { fontSize: 14, color: '#8E8E93' },
  creatorStats: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
});