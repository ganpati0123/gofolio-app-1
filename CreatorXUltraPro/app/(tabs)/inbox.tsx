// CreatorX Ultra Pro - Inbox Tab Screen (Level 1)
import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, RefreshControl, Image } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useNotifications } from '../../src/hooks';
import { LayoutConstants, formatTimeAgo, formatNumber } from '../../src/constants';

export default function InboxScreen() {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();
  const router = useRouter();
  const { notifications, isLoading, isRefreshing, refresh, markAsRead, markAllAsRead } = useNotifications();

  const handleNotificationPress = async (id: string, type: string) => {
    await light();
    if (type === 'follow') {
      router.push(`/inbox/profile`);
    } else {
      router.push(`/inbox/video/${id}`);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const renderNotification = ({ item }: { item: any }) => (
    <Pressable 
      style={[styles.notificationCard, !item.isRead && styles.unreadCard, isDark && styles.cardDark]} 
      onPress={() => handleNotificationPress(item.id, item.type)}
    >
      <View style={styles.iconContainer}>
        {item.fromUser ? (
          <Image source={{ uri: item.fromUser.avatar }} style={styles.avatar} />
        ) : (
          <Text style={styles.icon}>{item.type === 'like' ? '❤️' : item.type === 'comment' ? '💬' : item.type === 'follow' ? '👤' : item.type === 'share' ? '📤' : '🔔'}</Text>
        )}
      </View>
      <View style={styles.content}>
        <Text style={[styles.message, isDark && styles.textDark]} numberOfLines={2}>
          {item.fromUser 
            ? `${item.fromUser.displayName} ${item.type === 'like' ? 'liked' : item.type === 'comment' ? 'commented on' : item.type === 'follow' ? 'started following you' : item.type === 'share' ? 'shared' : 'mentioned you in'} your video`
            : item.message
          }
        </Text>
        <Text style={[styles.time, isDark && styles.textSecondary]}>{formatTimeAgo(item.createdAt)}</Text>
      </View>
      {!item.isRead && <View style={[styles.unreadDot, isDark && styles.unreadDotDark]} />}
    </Pressable>
  );

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={[styles.title, isDark && styles.textDark]}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.badge}><Text style={styles.badgeText}>{unreadCount}</Text></View>
          )}
        </View>
        {unreadCount > 0 && (
          <Pressable onPress={markAllAsRead}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.tabs}>
        <Pressable style={[styles.tab, styles.tabActive]}><Text style={styles.tabText}>All</Text></Pressable>
        <Pressable style={styles.tab}><Text style={[styles.tabText, isDark && styles.textSecondary]}>Likes</Text></Pressable>
        <Pressable style={styles.tab}><Text style={[styles.tabText, isDark && styles.textSecondary]}>Comments</Text></Pressable>
        <Pressable style={styles.tab}><Text style={[styles.tabText, isDark && styles.textSecondary]}>Follows</Text></Pressable>
      </View>

      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl 
            refreshing={isRefreshing} 
            onRefresh={refresh} 
            tintColor={isDark ? '#FF375F' : '#FF2D55'} 
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  containerDark: { backgroundColor: '#000000' },
  header: { padding: 20, paddingTop: 60, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTop: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '700', color: '#000000' },
  badge: { backgroundColor: '#FF2D55', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginLeft: 12 },
  badgeText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  markAllText: { fontSize: 14, color: '#FF2D55', fontWeight: '600' },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 16, gap: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F2F2F7' },
  tabActive: { backgroundColor: '#FF2D55' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#000000' },
  list: { paddingHorizontal: 16 },
  notificationCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 12 },
  unreadCard: { backgroundColor: '#FFF0F5' },
  cardDark: { backgroundColor: '#1C1C1E' },
  iconContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#E5E5EA', alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  icon: { fontSize: 20 },
  content: { flex: 1, marginLeft: 12 },
  message: { fontSize: 15, color: '#000000', lineHeight: 22 },
  time: { fontSize: 13, color: '#8E8E93', marginTop: 4 },
  unreadDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF2D55' },
  unreadDotDark: { backgroundColor: '#FF375F' },
});