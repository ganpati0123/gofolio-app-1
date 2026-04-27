// Profile Analytics Screen (Level 4)
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useProfileStats } from '../../src/hooks';
import { formatNumber } from '../../src/constants';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();
  const router = useRouter();
  const { stats, isLoading } = useProfileStats();

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Text style={styles.back}>← Back</Text></Pressable>
        <Text style={[styles.title, isDark && styles.textDark]}>Analytics</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.overview}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Overview</Text>
        <View style={styles.cardsRow}>
          <View style={[styles.card, isDark && styles.cardDark]}><Text style={[styles.cardNum, isDark && styles.textDark]}>{formatNumber(stats?.totalViews || 0)}</Text><Text style={styles.cardLbl}>Total Views</Text></View>
          <View style={[styles.card, isDark && styles.cardDark]}><Text style={[styles.cardNum, isDark && styles.textDark]}>{formatNumber(stats?.totalLikes || 0)}</Text><Text style={styles.cardLbl}>Total Likes</Text></View>
        </View>
        <View style={styles.cardsRow}>
          <View style={[styles.card, isDark && styles.cardDark]}><Text style={[styles.cardNum, isDark && styles.textDark]}>{formatNumber(stats?.totalComments || 0)}</Text><Text style={styles.cardLbl}>Comments</Text></View>
          <View style={[styles.card, isDark && styles.cardDark]}><Text style={[styles.cardNum, isDark && styles.textDark]}>{formatNumber(stats?.shares || 0)}</Text><Text style={styles.cardLbl}>Shares</Text></View>
        </View>
      </View>
      <View style={styles.growth}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Follower Growth</Text>
        <View style={[styles.chart, isDark && styles.chartDark]}><Text style={styles.chartText}>[Chart Placeholder]</Text></View>
      </View>
      <View style={styles.growth}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Views Over Time</Text>
        <View style={[styles.chart, isDark && styles.chartDark]}><Text style={styles.chartText}>[Views Chart]</Text></View>
      </View>
      <View style={styles.tips}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Tips</Text>
        <View style={[styles.tip, isDark && styles.tipDark]}><Text style={styles.tipText}>📈 Post consistently to grow your audience</Text></View>
        <View style={[styles.tip, isDark && styles.tipDark]}><Text style={styles.tipText}>🎵 Use trending sounds for visibility</Text></View>
        <View style={[styles.tip, isDark && styles.tipDark]}><Text style={styles.tipText}>💬 Respond to comments quickly</Text></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  containerDark: { backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
  back: { color: '#FF2D55', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 20, fontWeight: '700', color: '#000' },
  textDark: { color: '#FFF' },
  textSecondary: { color: '#8E8E93' },
  overview: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#000', marginBottom: 16 },
  cardsRow: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  card: { flex: 1, backgroundColor: '#F2F2F7', borderRadius: 16, padding: 20, alignItems: 'center' },
  cardDark: { backgroundColor: '#1C1C1E' },
  cardNum: { fontSize: 24, fontWeight: '700', color: '#000' },
  cardLbl: { color: '#8E8E93', fontSize: 14, marginTop: 4 },
  growth: { padding: 20 },
  chart: { height: 200, backgroundColor: '#F2F2F7', borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  chartDark: { backgroundColor: '#1C1C1E' },
  chartText: { color: '#8E8E93' },
  tips: { padding: 20 },
  tip: { backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 12 },
  tipDark: { backgroundColor: '#1C1C1E' },
  tipText: { color: '#000', fontSize: 15 },
  cardDark: { backgroundColor: '#1C1C1E' },
});
