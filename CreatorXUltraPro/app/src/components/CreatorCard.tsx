// CreatorX Ultra Pro - Creator Card Component
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import Animated from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, formatNumber } from '../../constants';
import { Creator } from '../../types';

interface CreatorCardProps {
  creator: Creator;
  onPress: () => void;
  showStats?: boolean;
}

export const CreatorCard: React.FC<CreatorCardProps> = ({ creator, onPress, showStats = true }) => {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();

  const handlePress = async () => {
    await light();
    onPress();
  };

  return (
    <Pressable style={[styles.container, isDark && styles.containerDark]} onPress={handlePress}>
      <View style={styles.content}>
        <Image source={{ uri: creator.avatar }} style={styles.avatar} />
        {creator.verified && <View style={styles.badge}><Text style={styles.badgeText}>✓</Text></View>}
        <View style={styles.info}>
          <Text style={[styles.displayName, isDark && styles.textDark]}>{creator.displayName}</Text>
          <Text style={[styles.username, isDark && styles.textSecondary]}>@{creator.username}</Text>
          {showStats && (
            <Text style={[styles.stats, isDark && styles.textSecondary]}>
              {formatNumber(creator.followers)} followers
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { borderRadius: LayoutConstants.borderRadius.medium, backgroundColor: '#FFFFFF', marginBottom: 12 },
  containerDark: { backgroundColor: '#1C1C1E' },
  content: { flexDirection: 'row', padding: 12, alignItems: 'center' },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  badge: { position: 'absolute', bottom: 10, left: 40, backgroundColor: '#34C759', width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#FFFFFF', fontSize: 10, fontWeight: 'bold' },
  info: { marginLeft: 12, flex: 1 },
  displayName: { fontSize: 16, fontWeight: '600', color: '#000000' },
  username: { fontSize: 14, color: '#8E8E93' },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  stats: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
});

export default CreatorCard;
