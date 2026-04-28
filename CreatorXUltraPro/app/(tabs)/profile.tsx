// CreatorX Ultra Pro - Profile Tab Screen (Level 1)
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, TextInput, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useProfileStats } from '../../src/hooks';
import { LayoutConstants, AnimationConfig, formatNumber } from '../../src/constants';
import { currentUser, mockVideos } from '../../src/constants';

export default function ProfileScreen() {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const { stats, isLoading, loadStats } = useProfileStats();
  const [isEditing, setIsEditing] = useState(false);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleVideoPress = async (videoId: string) => {
    await medium();
    router.push(`/profile/video/${videoId}`);
  };

  const handleAnalytics = async () => {
    await light();
    router.push('/profile/analytics');
  };

  const handleEditProfile = async () => {
    await light();
    setIsEditing(!isEditing);
    router.push('/profile/edit');
  };

  const handleSettings = async () => {
    await light();
    router.push('/profile/settings');
  };

  const handleMonetization = async () => {
    await light();
    router.push('/monetization');
  };

  const handleDownloadApk = async () => {
    await medium();
    router.push('/download');
  };

  const renderVideo = ({ item, index }: { item: any; index: number }) => (
    <Pressable style={styles.videoGridItem} onPress={() => handleVideoPress(item.id)}>
      <Image source={{ uri: item.thumbnail }} style={styles.videoThumbnail} />
      <View style={styles.videoOverlay}>
        <Text style={styles.videoViews}>{formatNumber(item.views)} views</Text>
      </View>
    </Pressable>
  );

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, isDark && styles.textDark]}>Profile</Text>
          <Pressable onPress={handleSettings}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </Pressable>
        </View>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
          {currentUser.verified && <View style={styles.verifiedBadge}><Text style={styles.verifiedText}>✓</Text></View>}
        </View>
        <Text style={[styles.displayName, isDark && styles.textDark]}>{currentUser.displayName}</Text>
        <Text style={[styles.username, isDark && styles.textSecondary]}>@{currentUser.username}</Text>
        <Text style={[styles.bio, isDark && styles.textSecondary]}>{currentUser.bio}</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, isDark && styles.textDark]}>{formatNumber(currentUser.followers)}</Text>
            <Text style={[styles.statLabel, isDark && styles.textSecondary]}>Followers</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, isDark && styles.textDark]}>{formatNumber(currentUser.following)}</Text>
            <Text style={[styles.statLabel, isDark && styles.textSecondary]}>Following</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, isDark && styles.textDark]}>{formatNumber(currentUser.likes)}</Text>
            <Text style={[styles.statLabel, isDark && styles.textSecondary]}>Likes</Text>
          </View>
        </View>

        <View style={styles.actionsRow}>
          <Animated.View style={animatedStyle}>
            <Pressable style={[styles.editButton, isDark && styles.editButtonDark]} onPress={handleEditProfile}>
              <Text style={[styles.editButtonText, isDark && styles.textDark]}>Edit Profile</Text>
            </Pressable>
          </Animated.View>
          <Pressable style={[styles.monButton, isDark && styles.monButtonDark]} onPress={handleMonetization}>
            <Text style={styles.monButtonText}>💰 Monetization</Text>
          </Pressable>
        </View>

        <Pressable style={styles.apkBanner} onPress={handleDownloadApk}>
          <LinearGradient
            colors={['#FFDE78', '#F4B840', '#B47818']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.apkBannerGradient}
          >
            <Image
              source={require('../../assets/images/icon.png')}
              style={styles.apkBannerLogo}
            />
            <View style={styles.apkBannerTextWrap}>
              <Text style={styles.apkBannerTitle}>GoFolio · Max Level</Text>
              <Text style={styles.apkBannerSub}>Download signed Android APK →</Text>
            </View>
          </LinearGradient>
        </Pressable>
      </View>

      {/* Analytics Preview */}
      <Pressable style={[styles.analyticsCard, isDark && styles.cardDark]} onPress={handleAnalytics}>
        <Text style={[styles.analyticsTitle, isDark && styles.textDark]}>Analytics</Text>
        <View style={styles.analyticsRow}>
          <View style={styles.analyticsItem}>
            <Text style={[styles.analyticsNumber, isDark && styles.textDark]}>{formatNumber(stats?.totalViews || 0)}</Text>
            <Text style={[styles.analyticsLabel, isDark && styles.textSecondary]}>Total Views</Text>
          </View>
          <View style={styles.analyticsItem}>
            <Text style={[styles.analyticsNumber, isDark && styles.textDark]}>{formatNumber(stats?.totalLikes || 0)}</Text>
            <Text style={[styles.analyticsLabel, isDark && styles.textSecondary]}>Likes</Text>
          </View>
          <View style={styles.analyticsItem}>
            <Text style={[styles.analyticsNumber, isDark && styles.textDark]}>{formatNumber(stats?.shares || 0)}</Text>
            <Text style={[styles.analyticsLabel, isDark && styles.textSecondary]}>Shares</Text>
          </View>
        </View>
        <Text style={styles.viewMoreText}>View detailed analytics →</Text>
      </Pressable>

      {/* Videos Grid */}
      <View style={styles.videosSection}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>My Videos</Text>
        <Text style={[styles.videoCount, isDark && styles.textSecondary]}>{currentUser.videos} videos</Text>
      </View>
      <FlatList
        data={mockVideos.slice(0, 9)}
        renderItem={renderVideo}
        keyExtractor={(item) => item.id}
        numColumns={3}
        scrollEnabled={false}
        contentContainerStyle={styles.videoGrid}
      />

      {/* Menu Items */}
      <View style={styles.menuSection}>
        <Pressable style={[styles.menuItem, isDark && styles.menuItemDark]}>
          <Text style={[styles.menuIcon]}>❤️</Text>
          <Text style={[styles.menuText, isDark && styles.textDark]}>Favorites</Text>
        </Pressable>
        <Pressable style={[styles.menuItem, isDark && styles.menuItemDark]}>
          <Text style={[styles.menuIcon]}>🔖</Text>
          <Text style={[styles.menuText, isDark && styles.textDark]}>Bookmarks</Text>
        </Pressable>
        <Pressable style={[styles.menuItem, isDark && styles.menuItemDark]}>
          <Text style={[styles.menuIcon]}>📕</Text>
          <Text style={[styles.menuText, isDark && styles.textDark]}>Drafts</Text>
        </Pressable>
        <Pressable style={[styles.menuItem, isDark && styles.menuItemDark]}>
          <Text style={[styles.menuIcon]}>⏱️</Text>
          <Text style={[styles.menuText, isDark && styles.textDark]}>Watch History</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  containerDark: { backgroundColor: '#000000' },
  header: { padding: 20, paddingTop: 60 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '700', color: '#000000' },
  settingsIcon: { fontSize: 24 },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  profileSection: { alignItems: 'center', paddingHorizontal: 20 },
  avatarContainer: { position: 'relative' },
  avatar: { width: 96, height: 96, borderRadius: 48 },
  verifiedBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#34C759', width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF' },
  verifiedText: { color: '#FFFFFF', fontSize: 12, fontWeight: 'bold' },
  displayName: { fontSize: 24, fontWeight: '700', color: '#000000', marginTop: 16 },
  username: { fontSize: 16, color: '#8E8E93', marginTop: 4 },
  bio: { fontSize: 15, color: '#8E8E93', marginTop: 8, textAlign: 'center' },
  statsRow: { flexDirection: 'row', marginTop: 20, gap: 32 },
  statItem: { alignItems: 'center' },
  statNumber: { fontSize: 20, fontWeight: '700', color: '#000000' },
  statLabel: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  actionsRow: { flexDirection: 'row', marginTop: 20, gap: 12 },
  editButton: { paddingHorizontal: 24, paddingVertical: 12, backgroundColor: '#F2F2F7', borderRadius: 8 },
  editButtonDark: { backgroundColor: '#2C2C2E' },
  editButtonText: { fontSize: 16, fontWeight: '600', color: '#000000' },
  monButton: { paddingHorizontal: 20, paddingVertical: 12, backgroundColor: '#34C759', borderRadius: 8 },
  monButtonDark: { backgroundColor: '#34C759' },
  monButtonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  cardDark: { backgroundColor: '#1C1C1E' },
  analyticsCard: { margin: 20, padding: 20, backgroundColor: '#F2F2F7', borderRadius: 16 },
  analyticsTitle: { fontSize: 18, fontWeight: '600', color: '#000000', marginBottom: 16 },
  analyticsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  analyticsItem: { alignItems: 'center' },
  analyticsNumber: { fontSize: 20, fontWeight: '700', color: '#000000' },
  analyticsLabel: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  viewMoreText: { fontSize: 14, color: '#FF2D55', textAlign: 'center', marginTop: 16 },
  videosSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#000000' },
  videoCount: { fontSize: 14, color: '#8E8E93' },
  videoGrid: { paddingHorizontal: 16 },
  videoGridItem: { flex: 1/3, aspectRatio: 9/16, margin: 2, borderRadius: 4, overflow: 'hidden' },
  videoThumbnail: { width: '100%', height: '100%', resizeMode: 'cover' },
  videoOverlay: { position: 'absolute', bottom: 4, left: 4 },
  videoViews: { fontSize: 11, fontWeight: '600', color: '#FFFFFF', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 2 },
  menuSection: { padding: 20, gap: 12 },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#F2F2F7', borderRadius: 12 },
  menuItemDark: { backgroundColor: '#1C1C1E' },
  menuIcon: { fontSize: 20, marginRight: 16 },
  menuText: { fontSize: 16, color: '#000000' },
  apkBanner: {
    marginTop: 18,
    alignSelf: 'stretch',
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#F4B840',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  apkBannerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  apkBannerLogo: { width: 48, height: 48, borderRadius: 12, marginRight: 14 },
  apkBannerTextWrap: { flex: 1 },
  apkBannerTitle: { fontSize: 16, fontWeight: '900', color: '#080C20', letterSpacing: 0.3 },
  apkBannerSub: { fontSize: 13, color: '#080C20', opacity: 0.8, marginTop: 2, fontWeight: '600' },
});