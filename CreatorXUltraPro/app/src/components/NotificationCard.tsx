// CreatorX Ultra Pro - Notification Card Component
import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useHaptics } from '../../hooks';
import { LayoutConstants, formatTimeAgo } from '../../constants';
import { Notification } from '../../types';

interface NotificationCardProps {
  notification: Notification;
  onPress: () => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({ notification, onPress }) => {
  const { isDark } = useDarkMode();
  const { light } = useHaptics();

  const handlePress = async () => { await light(); onPress(); };

  const getIcon = () => {
    switch (notification.type) {
      case 'like': return '❤️';
      case 'comment': return '💬';
      case 'follow': return '👤';
      case 'mention': return '@';
      case 'share': return '📤';
      default: return '🔔';
    }
  };

  const getMessage = () => {
    if (notification.fromUser) return `${notification.fromUser.displayName} ${notification.type === 'like' ? 'liked' : notification.type === 'comment' ? 'commented on' : notification.type === 'follow' ? 'started following you' : 'mentioned you in'} your video`;
    return notification.message;
  };

  return (
    <Pressable style={[styles.container, isDark && styles.containerDark, !notification.isRead && styles.unread]} onPress={handlePress}>
      <View style={[styles.avatarContainer, isDark && styles.avatarContainerDark]}>
        {notification.fromUser ? <Image source={{ uri: notification.fromUser.avatar }} style={styles.avatar} /> : <Text style={styles.icon}>{getIcon()}</Text>}
      </View>
      <View style={styles.content}>
        <Text style={[styles.message, isDark && styles.textDark]}>{getMessage()}</Text>
        <Text style={[styles.time, isDark && styles.textSecondary]}>{formatTimeAgo(notification.createdAt)}</Text>
      </View>
      {!notification.isRead && <View style={[styles.dot, isDark && styles.dotDark]} />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12, backgroundColor: '#FFFFFF', borderRadius: LayoutConstants.borderRadius.medium, marginBottom: 8 },
  containerDark: { backgroundColor: '#1C1C1E' },
  unread: { backgroundColor: '#FFF0F5' },
  avatarContainer: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#F2F2F7', alignItems: 'center', justifyContent: 'center' },
  avatarContainerDark: { backgroundColor: '#2C2C2E' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  icon: { fontSize: 20 },
  content: { flex: 1, marginLeft: 12 },
  message: { fontSize: 15, color: '#000000' },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93', fontSize: 13 },
  time: { fontSize: 13, color: '#8E8E93', marginTop: 2 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF2D55', alignSelf: 'center' },
  dotDark: { backgroundColor: '#FF375F' },
});

export default NotificationCard;
