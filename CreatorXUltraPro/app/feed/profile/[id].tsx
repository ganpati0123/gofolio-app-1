// Feed Profile Screen (Level 4) - Full Creator Profile
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image, FlatList } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useDarkMode, useHaptics } from '../../src/hooks';
import { formatNumber, mockCreators, mockVideos } from '../../src/constants';

export default function ProfileScreen() {
  const { id } = useLocalSearchParams();
  const { isDark } = useDarkMode();
  const { light } = useHaptics();
  const router = useRouter();
  const creator = mockCreators.find(c => c.id === id) || mockCreators[0];
  const videos = mockVideos.filter(v => v.creator.id === creator.id).slice(0, 9);

  const handleVideoPress = (videoId: string) => router.push(`/feed/video/${videoId}`);

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>← Back</Text></Pressable>
      </View>
      <View style={styles.profile}>
        <Image source={{ uri: creator.avatar }} style={styles.avatar} />
        {creator.verified && <View style={styles.verified}><Text style={styles.verifiedText}>✓</Text></View>}
        <Text style={[styles.name, isDark && styles.textDark]}>{creator.displayName}</Text>
        <Text style={styles.username}>@{creator.username}</Text>
        <Text style={[styles.bio, isDark && styles.textSecondary]}>{creator.bio}</Text>
        <View style={styles.stats}>
          <View style={styles.statItem}><Text style={[styles.statNum, isDark && styles.textDark]}>{formatNumber(creator.followers)}</Text><Text style={styles.statLbl}>Followers</Text></View>
          <View style={styles.statItem}><Text style={[styles.statNum, isDark && styles.textDark]}>{formatNumber(creator.following)}</Text><Text style={styles.statLbl}>Following</Text></View>
          <View style={styles.statItem}><Text style={[styles.statNum, isDark && styles.textDark]}>{formatNumber(creator.likes)}</Text><Text style={styles.statLbl}>Likes</Text></View>
        </View>
        <Pressable style={styles.followBtn}><Text style={styles.followTxt}>Follow</Text></Pressable>
      </View>
      <Text style={[styles.vids, isDark && styles.textDark]}>{creator.videos} Videos</Text>
      <FlatList data={videos} renderItem={({ item }) => (
        <Pressable style={styles.vidGrid} onPress={() => handleVideoPress(item.id)}>
          <Image source={{ uri: item.thumbnail }} style={styles.vidThumb} />
          <Text style={styles.vidViews}>{formatNumber(item.views)}</Text>
        </Pressable>
      )} keyExtractor={i => i.id} numColumns={3} scrollEnabled={false} contentContainerStyle={styles.grid} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  containerDark: { backgroundColor: '#000' },
  header: { padding: 20, paddingTop: 50 },
  back: { fontSize: 16, color: '#FF2D55', fontWeight: '600' },
  profile: { alignItems: 'center', padding: 20 },
  avatar: { width: 120, height: 120, borderRadius: 60 },
  verified: { position: 'absolute', top: 130, right: 140, backgroundColor: '#34C759', width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#FFF' },
  verifiedText: { color: '#FFF', fontSize: 14, fontWeight: 'bold' },
  name: { fontSize: 24, fontWeight: '700', color: '#000', marginTop: 16 },
  username: { color: '#8E8E93', fontSize: 16, marginTop: 4 },
  bio: { textAlign: 'center', color: '#8E8E93', marginTop: 12, paddingHorizontal: 40 },
  stats: { flexDirection: 'row', gap: 32, marginTop: 20 },
  statItem: { alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '700', color: '#000' },
  statLbl: { color: '#8E8E93', fontSize: 13 },
  textDark: { color: '#FFF' },
  textSecondary: { color: '#8E8E93' },
  followBtn: { marginTop: 20, backgroundColor: '#FF2D55', paddingHorizontal: 40, paddingVertical: 12, borderRadius: 24 },
  followTxt: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  vids: { fontSize: 18, fontWeight: '600', color: '#000', padding: 20 },
  grid: { paddingHorizontal: 16 },
  vidGrid: { flex: 1/3, aspectRatio: 9/16, margin: 2, borderRadius: 4, overflow: 'hidden' },
  vidThumb: { width: '100%', height: '100%', resizeMode: 'cover' },
  vidViews: { position: 'absolute', bottom: 4, left: 4, color: '#FFF', fontSize: 10, fontWeight: '600', textShadowColor: 'rgba(0,0,0,0.5)' },
});
