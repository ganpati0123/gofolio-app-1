// CreatorX Ultra Pro - Audio Track Card Component
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, formatNumber, formatDuration } from '../../constants';
import { AudioTrack } from '../../types';

interface AudioTrackCardProps {
  track: AudioTrack;
  onPress: () => void;
}

export const AudioTrackCard: React.FC<AudioTrackCardProps> = ({ track, onPress }) => {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();

  const handlePress = async () => { await light(); onPress(); };

  return (
    <Pressable style={[styles.container, isDark && styles.containerDark]} onPress={handlePress}>
      <Image source={{ uri: track.cover }} style={styles.cover} />
      {track.isOriginal && <View style={styles.originalBadge}><Text style={styles.originalText}>Original</Text></View>}
      <View style={styles.content}>
        <Text style={[styles.title, isDark && styles.textDark]} numberOfLines={1}>{track.title}</Text>
        <Text style={[styles.artist, isDark && styles.textSecondary]}>{track.artist}</Text>
        <Text style={[styles.usage, isDark && styles.textSecondary]}>{formatNumber(track.usage)} videos • {formatDuration(track.duration)}</Text>
      </View>
      {track.isTrending && <View style={styles.trendingBadge}><Text style={styles.trendingText}>🔥</Text></View>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12, backgroundColor: '#FFFFFF', borderRadius: LayoutConstants.borderRadius.medium, marginBottom: 8, alignItems: 'center' },
  containerDark: { backgroundColor: '#1C1C1E' },
  cover: { width: 56, height: 56, borderRadius: 8 },
  originalBadge: { position: 'absolute', top: 8, left: 8, backgroundColor: '#FF9500', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  originalText: { fontSize: 10, color: '#FFFFFF', fontWeight: '600' },
  content: { flex: 1, marginLeft: 12 },
  title: { fontSize: 15, fontWeight: '600', color: '#000000' },
  artist: { fontSize: 14, color: '#8E8E93' },
  usage: { fontSize: 12, color: '#8E8E93', marginTop: 2 },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  trendingBadge: { backgroundColor: '#FF2D55', width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  trendingText: { fontSize: 16 },
});

export default AudioTrackCard;
