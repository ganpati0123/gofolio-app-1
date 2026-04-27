// CreatorX Ultra Pro - Challenge Card Component
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, formatNumber } from '../../constants';
import { Challenge } from '../../types';

interface ChallengeCardProps {
  challenge: Challenge;
  onPress: () => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, onPress }) => {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();

  const handlePress = async () => { await light(); onPress(); };

  return (
    <Pressable style={[styles.container, isDark && styles.containerDark]} onPress={handlePress}>
      <Image source={{ uri: challenge.banner }} style={styles.banner} />
      <View style={styles.content}>
        <Text style={[styles.name, isDark && styles.textDark]}>{challenge.name}</Text>
        <Text style={[styles.description, isDark && styles.textSecondary]}>{challenge.description}</Text>
        <View style={styles.footer}>
          <Text style={[styles.stats, isDark && styles.textSecondary]}>{formatNumber(challenge.videos)} videos</Text>
          {challenge.isParticipated && <View style={styles.participatedBadge}><Text style={styles.participatedText}>Joined</Text></View>}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { borderRadius: LayoutConstants.borderRadius.medium, backgroundColor: '#FFFFFF', marginBottom: 12, overflow: 'hidden' },
  containerDark: { backgroundColor: '#1C1C1E' },
  banner: { width: '100%', height: 120, resizeMode: 'cover' },
  content: { padding: 12 },
  name: { fontSize: 16, fontWeight: '600', color: '#000000' },
  description: { fontSize: 14, color: '#8E8E93', marginTop: 4 },
  footer: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  stats: { fontSize: 13, color: '#8E8E93' },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  participatedBadge: { backgroundColor: '#34C759', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  participatedText: { fontSize: 12, color: '#FFFFFF', fontWeight: '600' },
});

export default ChallengeCard;
