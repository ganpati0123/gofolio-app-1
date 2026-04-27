// Feed Video Screen (Level 2) - Full Video Player with Comments
import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Image, FlatList, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useComments } from '../../../src/hooks';
import { LayoutConstants, formatNumber, formatTimeAgo, mockVideos, mockCreators } from '../../../src/constants';

export default function VideoScreen() {
  const { id } = useLocalSearchParams();
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const { comments, isLoading, addComment, likeComment } = useComments(id as string);
  const video = mockVideos.find(v => v.id === id) || mockVideos[0];
  const [commentText, setCommentText] = useState('');

  const handleUserPress = async () => {
    await light();
    router.push(`/feed/user/${video.creator.id}`);
  };

  const handleReply = async (commentId: string) => {
    await light();
    router.push(`/feed/comment/${commentId}`);
  };

  const handleSendComment = async () => {
    if (commentText.trim()) {
      await addComment(commentText);
      setCommentText('');
    }
  };

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <Image source={{ uri: video.thumbnail }} style={styles.video} />
      <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.gradient} />
      
      {/* Video Info */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content}>
        {/* Creator Info */}
        <Pressable style={styles.creatorSection} onPress={handleUserPress}>
          <Image source={{ uri: video.creator.avatar }} style={styles.avatar} />
          <View style={styles.creatorInfo}>
            <Text style={styles.creatorName}>@{video.creator.username}</Text>
            <Text style={styles.creatorBio}>{video.creator.bio}</Text>
          </View>
          <Pressable style={styles.followButton}>
            <Text style={styles.followText}>Follow</Text>
          </Pressable>
        </Pressable>

        {/* Caption */}
        <Text style={styles.caption}>{video.caption}</Text>
        <Text style={styles.hashtags}>{video.hashtags.map(t => `#${t}`).join(' ')}</Text>

        {/* Stats */}
        <View style={styles.statsRow}>
          <Text style={styles.statText}>❤️ {formatNumber(video.likes)}</Text>
          <Text style={styles.statText}>💬 {formatNumber(video.comments)}</Text>
          <Text style={styles.statText}>📤 {formatNumber(video.shares)}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <Pressable style={styles.actionBtn}><Text>❤️</Text><Text style={styles.actionText}>Like</Text></Pressable>
          <Pressable style={styles.actionBtn}><Text>💬</Text><Text style={styles.actionText}>Comment</Text></Pressable>
          <Pressable style={styles.actionBtn}><Text>📤</Text><Text style={styles.actionText}>Share</Text></Pressable>
          <Pressable style={styles.actionBtn}><Text>🔖</Text><Text style={styles.actionText}>Save</Text></Pressable>
        </View>

        {/* Comments Section */}
        <View style={styles.commentsSection}>
          <Text style={[styles.commentsTitle, isDark && styles.textDark]}>Comments ({comments.length})</Text>
          
          <View style={styles.commentInput}>
            <TextInput
              style={[styles.input, isDark && styles.inputDark]}
              placeholder="Add a comment..."
              placeholderTextColor="#8E8E93"
              value={commentText}
              onChangeText={setCommentText}
            />
            <Pressable style={styles.sendButton} onPress={handleSendComment}>
              <Text style={styles.sendText}>Send</Text>
            </Pressable>
          </View>

          {comments.map(comment => (
            <Pressable key={comment.id} style={styles.comment} onPress={() => handleReply(comment.id)}>
              <Image source={{ uri: comment.user.avatar }} style={styles.commentAvatar} />
              <View style={styles.commentContent}>
                <Text style={styles.commentUser}>{comment.user.username}</Text>
                <Text style={styles.commentText}>{comment.text}</Text>
                <View style={styles.commentFooter}>
                  <Text style={styles.commentTime}>{formatTimeAgo(comment.createdAt)}</Text>
                  <Pressable onPress={() => likeComment(comment.id)}>
                    <Text style={styles.likeBtn}>{comment.isLiked ? '❤️' : '🤍'} {comment.likes}</Text>
                  </Pressable>
                  <Pressable><Text style={styles.replyBtn}>Reply</Text></Pressable>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  containerDark: { backgroundColor: '#000000' },
  video: { width: '100%', height: 300, resizeMode: 'cover' },
  gradient: { ...StyleSheet.absoluteFillObject, marginTop: 300 },
  header: { padding: 20, paddingTop: 50 },
  backButton: { alignSelf: 'flex-start' },
  backText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  content: { flex: 1, marginTop: -100 },
  creatorSection: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  creatorInfo: { flex: 1, marginLeft: 12 },
  creatorName: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  creatorBio: { color: '#FFF', fontSize: 14, opacity: 0.8 },
  followButton: { backgroundColor: '#FF2D55', paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20 },
  followText: { color: '#FFF', fontWeight: '600' },
  caption: { color: '#FFF', fontSize: 15, paddingHorizontal: 16, lineHeight: 22 },
  hashtags: { color: '#FF2D55', fontSize: 14, paddingHorizontal: 16, marginTop: 8 },
  statsRow: { flexDirection: 'row', gap: 20, padding: 16 },
  statText: { color: '#FFF', fontSize: 14 },
  actions: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 16 },
  actionBtn: { alignItems: 'center' },
  actionText: { color: '#FFF', fontSize: 12, marginTop: 4 },
  commentsSection: { padding: 16, flex: 1 },
  commentsTitle: { fontSize: 18, fontWeight: '600', color: '#000', marginBottom: 16 },
  textDark: { color: '#FFF' },
  commentInput: { flexDirection: 'row', marginBottom: 16 },
  input: { flex: 1, backgroundColor: '#F2F2F7', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, marginRight: 8 },
  inputDark: { backgroundColor: '#2C2C2E', color: '#FFF' },
  sendButton: { backgroundColor: '#FF2D55', paddingHorizontal: 16, borderRadius: 20, justifyContent: 'center' },
  sendText: { color: '#FFF', fontWeight: '600' },
  comment: { flexDirection: 'row', marginBottom: 16 },
  commentAvatar: { width: 40, height: 40, borderRadius: 20 },
  commentContent: { flex: 1, marginLeft: 12 },
  commentUser: { fontSize: 14, fontWeight: '600', color: '#FFF' },
  commentText: { color: '#FFF', fontSize: 14, marginTop: 2 },
  commentFooter: { flexDirection: 'row', gap: 12, marginTop: 4 },
  commentTime: { color: '#8E8E93', fontSize: 12 },
  likeBtn: { color: '#8E8E93', fontSize: 12 },
  replyBtn: { color: '#8E8E93', fontSize: 12 },
});
