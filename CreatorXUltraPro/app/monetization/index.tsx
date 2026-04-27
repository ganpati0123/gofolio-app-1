// CreatorX Ultra Pro - Monetization Dashboard (Level 1)
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Dimensions, FlatList, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useEarnings, useTransactions, useBrandDeals } from '../../src/hooks';
import { LayoutConstants, formatNumber, formatCurrency } from '../../src/constants';

const { width } = Dimensions.get('window');

export default function MonetizationScreen() {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();
  const router = useRouter();
  const { earnings, isLoading } = useEarnings();
  const { transactions, isLoading: txnLoading } = useTransactions();
  const { deals, isLoading: dealsLoading, acceptDeal, declineDeal } = useBrandDeals();

  const handleWithdraw = () => router.push('/monetization/withdraw');
  const handleHistory = () => router.push('/monetization/history');
  const handleBrandDeals = () => router.push('/monetization/branddeals');

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={[styles.title, isDark && styles.textDark]}>Monetization</Text>
        <Text style={[styles.subtitle, isDark && styles.textSecondary]}>Earn from your content</Text>
      </View>

      {/* Earnings Overview */}
      <View style={[styles.earningsCard, isDark && styles.cardDark]}>
        <LinearGradient colors={['#FF2D55', '#FF9500']} style={styles.earningsGradient}>
          <Text style={styles.earningsLabel}>Total Earnings</Text>
          <Text style={styles.earningsAmount}>{formatCurrency(earnings?.total || 0)}</Text>
          <View style={styles.earningsRow}>
            <View style={styles.earningsItem}>
              <Text style={styles.earningsItemLabel}>Available</Text>
              <Text style={styles.earningsItemValue}>{formatCurrency(earnings?.available || 0)}</Text>
            </View>
            <View style={styles.earningsItem}>
              <Text style={styles.earningsItemLabel}>Pending</Text>
              <Text style={styles.earningsItemValue}>{formatCurrency(earnings?.pending || 0)}</Text>
            </View>
          </View>
        </LinearGradient>
      </View>

      {/* Monthly Stats */}
      <View style={styles.monthlySection}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>This Month</Text>
        <View style={styles.monthlyCard}>
          <Text style={[styles.monthlyAmount, isDark && styles.textDark]}>{formatCurrency(earnings?.thisMonth || 0)}</Text>
          <Text style={styles.monthlyChange}>+14% vs last month</Text>
        </View>
      </View>

      {/* Breakdown */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Earnings Breakdown</Text>
        {earnings?.breakdown.map((item, idx) => (
          <View key={idx} style={[styles.breakdownItem, isDark && styles.breakdownItemDark]}>
            <View style={styles.breakdownLeft}>
              <Text style={[styles.breakdownLabel, isDark && styles.textDark]}>{item.source.charAt(0).toUpperCase() + item.source.slice(1).replace('_', ' ')}</Text>
              <Text style={[styles.breakdownPct, isDark && styles.textSecondary]}>{item.percentage}%</Text>
            </View>
            <Text style={[styles.breakdownAmount, isDark && styles.textDark]}>{formatCurrency(item.amount)}</Text>
          </View>
        ))}
      </View>

      {/* Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Actions</Text>
        <View style={styles.actionsGrid}>
          <Pressable style={[styles.actionCard, isDark && styles.actionCardDark]} onPress={handleWithdraw}>
            <Text style={styles.actionIcon}>💸</Text>
            <Text style={[styles.actionLabel, isDark && styles.textDark]}>Withdraw</Text>
            <Text style={[styles.actionDesc, isDark && styles.textSecondary]}>Transfer to bank</Text>
          </Pressable>
          <Pressable style={[styles.actionCard, isDark && styles.actionCardDark]} onPress={handleHistory}>
            <Text style={styles.actionIcon}>📜</Text>
            <Text style={[styles.actionLabel, isDark && styles.textDark]}>History</Text>
            <Text style={[styles.actionDesc, isDark && styles.textSecondary]}>View all transactions</Text>
          </Pressable>
          <Pressable style={[styles.actionCard, isDark && styles.actionCardDark]} onPress={handleBrandDeals}>
            <Text style={styles.actionIcon}>🤝</Text>
            <Text style={[styles.actionLabel, isDark && styles.textDark]}>Brand Deals</Text>
            <Text style={[styles.actionDesc, isDark && styles.textSecondary]}>{deals?.filter(d => d.status === 'pending').length || 0} pending offers</Text>
          </Pressable>
          <Pressable style={[styles.actionCard, isDark && styles.actionCardDark]}>
            <Text style={styles.actionIcon}>🎁</Text>
            <Text style={[styles.actionLabel, isDark && styles.textDark]}>Gifts</Text>
            <Text style={[styles.actionDesc, isDark && styles.textSecondary]}>Received gifts</Text>
          </Pressable>
        </View>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Recent Transactions</Text>
          <Pressable onPress={handleHistory}><Text style={styles.viewAll}>View All</Text></Pressable>
        </View>
        {transactions.slice(0, 5).map((txn) => (
          <View key={txn.id} style={[styles.txnItem, isDark && styles.txnItemDark]}>
            <View style={styles.txnIcon}>
              <Text>{txn.type === 'withdrawal' ? '💸' : txn.type === 'gift' ? '🎁' : txn.type === 'brand_deal' ? '🤝' : '💰'}</Text>
            </View>
            <View style={styles.txnInfo}>
              <Text style={[styles.txnTitle, isDark && styles.textDark]}>{txn.type.charAt(0).toUpperCase() + txn.type.slice(1).replace('_', ' ')}</Text>
              <Text style={styles.txnDate}>{txn.details}</Text>
            </View>
            <View style={styles.txnAmount}>
              <Text style={[styles.txnValue, isDark && styles.textDark]}>{formatCurrency(txn.amount)}</Text>
              <View style={[styles.txnStatus, txn.status === 'completed' && styles.txnCompleted, txn.status === 'pending' && styles.txnPending]}>
                <Text style={styles.txnStatusText}>{txn.status}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Tips */}
      <View style={[styles.tipsCard, isDark && styles.tipsCardDark]}>
        <Text style={[styles.tipsTitle, isDark && styles.textDark]}>💡 Tips to increase earnings</Text>
        <Text style={[styles.tipText, isDark && styles.textSecondary]}>• Post consistently to grow your audience</Text>
        <Text style={[styles.tipText, isDark && styles.textSecondary]}>• Use trending sounds for more visibility</Text>
        <Text style={[styles.tipText, isDark && styles.textSecondary]}>• Engage with your audience in comments</Text>
        <Text style={[styles.tipText, isDark && styles.textSecondary]}>• Apply for brand deals when available</Text>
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
  earningsCard: { margin: 20, borderRadius: 20, overflow: 'hidden' },
  cardDark: { backgroundColor: '#1C1C1E' },
  earningsGradient: { padding: 24 },
  earningsLabel: { fontSize: 14, color: 'rgba(255,255,255,0.8)' },
  earningsAmount: { fontSize: 40, fontWeight: '700', color: '#FFFFFF', marginTop: 8 },
  earningsRow: { flexDirection: 'row', marginTop: 20, gap: 32 },
  earningsItem: {},
  earningsItemLabel: { fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  earningsItemValue: { fontSize: 18, fontWeight: '600', color: '#FFFFFF', marginTop: 4 },
  monthlySection: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#000000', marginBottom: 16 },
  monthlyCard: { backgroundColor: '#F2F2F7', borderRadius: 16, padding: 20, alignItems: 'center' },
  monthlyAmount: { fontSize: 28, fontWeight: '700', color: '#000000' },
  monthlyChange: { color: '#34C759', fontSize: 14, marginTop: 4 },
  section: { padding: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  viewAll: { color: '#FF2D55', fontSize: 14, fontWeight: '600' },
  breakdownItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 8 },
  breakdownItemDark: { backgroundColor: '#1C1C1E' },
  breakdownLeft: {},
  breakdownLabel: { fontSize: 15, fontWeight: '500', color: '#000000' },
  breakdownPct: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  breakdownAmount: { fontSize: 18, fontWeight: '600', color: '#000000' },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  actionCard: { width: '48%', backgroundColor: '#F2F2F7', borderRadius: 16, padding: 20, marginBottom: 12 },
  actionCardDark: { backgroundColor: '#1C1C1E' },
  actionIcon: { fontSize: 28, marginBottom: 8 },
  actionLabel: { fontSize: 16, fontWeight: '600', color: '#000000' },
  actionDesc: { fontSize: 13, color: '#8E8E93', marginTop: 4 },
  txnItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 8 },
  txnItemDark: { backgroundColor: '#1C1C1E' },
  txnIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E5E5EA', alignItems: 'center', justifyContent: 'center' },
  txnInfo: { flex: 1, marginLeft: 12 },
  txnTitle: { fontSize: 15, fontWeight: '500', color: '#000000' },
  txnDate: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  txnAmount: { alignItems: 'flex-end' },
  txnValue: { fontSize: 16, fontWeight: '600', color: '#000000' },
  txnStatus: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8, marginTop: 4 },
  txnCompleted: { backgroundColor: '#34C759' },
  txnPending: { backgroundColor: '#FF9500' },
  txnStatusText: { fontSize: 11, color: '#FFFFFF', fontWeight: '600' },
  tipsCard: { margin: 20, padding: 20, backgroundColor: '#FFF8E6', borderRadius: 16 },
  tipsCardDark: { backgroundColor: '#1C1C1E' },
  tipsTitle: { fontSize: 16, fontWeight: '600', color: '#000000', marginBottom: 12 },
  tipText: { fontSize: 14, color: '#8E8E93', marginBottom: 8 },
});
