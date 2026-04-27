// CreatorX Ultra Pro - Hashtag Card Component
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, formatNumber } from '../../constants';
import { Hashtag } from '../../types';

interface HashtagCardProps {
  hashtag: Hashtag;
  onPress: () => void;
  onFollow?: () => void;
}

export const HashtagCard: React.FC<HashtagCardProps> = ({ hashtag, onPress, onFollow }) => {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();

  const handlePress = async () => { await light(); onPress(); };
  const handleFollow = async () => { await light(); onFollow?.(); };

  return (
    <Pressable style={[styles.container, isDark && styles.containerDark]} onPress={handlePress}>
      <View style={styles.rankContainer}>
        <Text style={[styles.rank, isDark && styles.textDark]}>#{hashtag.rank}</Text>
      </View>
      <View style={styles.content}>
        <Text style={[styles.tag, isDark && styles.textDark]}>#{hashtag.tag}</Text>
        <Text style={[styles.stats, isDark && styles.textSecondary]}>{formatNumber(hashtag.videos)} videos • {formatNumber(hashtag.views)} views</Text>
      </View>
      <Pressable style={[styles.followButton, isDark && styles.followButtonDark]} onPress={handleFollow}>
        <Text style={[styles.followText, hashtag.isFollowing && styles.followingText]}>{hashtag.isFollowing ? 'Following' : 'Follow'}</Text>
      </Pressable>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12, backgroundColor: '#FFFFFF', borderRadius: LayoutConstants.borderRadius.medium, marginBottom: 8, alignItems: 'center' },
  containerDark: { backgroundColor: '#1C1C1E' },
  rankContainer: { width: 40, alignItems: 'center' },
  rank: { fontSize: 18, fontWeight: '700', color: '#000000' },
  content: { flex: 1, marginLeft: 12 },
  tag: { fontSize: 16, fontWeight: '600', color: '#000000' },
  stats: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  followButton: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: LayoutConstants.borderRadius.round, backgroundColor: '#FF2D55' },
  followButtonDark: { backgroundColor: '#FF375F' },
  followText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  followingText: { color: '#8E8E93' },
});

export default HashtagCard;
