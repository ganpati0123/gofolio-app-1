// CreatorX Ultra Pro - Create Tab Screen (Level 1)
import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, TextInput, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, FadeIn, SlideInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics, useFilters, useAudioTracks } from '../../src/hooks';
import { LayoutConstants, AnimationConfig } from '../../src/constants';

export default function CreateScreen() {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const { filters, isLoading: filtersLoading } = useFilters();
  const { tracks, isLoading: tracksLoading } = useAudioTracks();
  const [step, setStep] = useState(1);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleRecord = async () => {
    await medium();
    scale.value = withSpring(0.95, AnimationConfig.spring);
    setTimeout(() => { scale.value = withSpring(1, AnimationConfig.spring); }, 100);
    router.push('/create/record');
  };

  const handleGallery = async () => {
    await light();
    router.push('/create/gallery');
  };

  const handleEffects = async () => {
    await light();
    router.push('/create/effects');
  };

  const handleFilters = async () => {
    await light();
    router.push('/create/filters');
  };

  const handleAudio = async () => {
    await light();
    router.push('/create/audio');
  };

  const handleCaption = async () => {
    await light();
    router.push('/create/caption');
  };

  const handlePost = async () => {
    await medium();
    router.push('/create/preview');
  };

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]}>
      <Animated.View entering={FadeIn.duration(500)} style={styles.header}>
        <Text style={[styles.title, isDark && styles.textDark]}>Create</Text>
        <Text style={[styles.subtitle, isDark && styles.textSecondary]}>Create amazing content</Text>
      </Animated.View>

      {/* Recording Options */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Start Creating</Text>
        <View style={styles.optionsRow}>
          <Pressable style={[styles.optionCard, isDark && styles.optionCardDark]} onPress={handleRecord}>
            <LinearGradient colors={['#FF2D55', '#FF9500']} style={styles.optionGradient}>
              <Text style={styles.optionIcon}>🎥</Text>
              <Text style={styles.optionLabel}>Record</Text>
            </LinearGradient>
          </Pressable>
          <Pressable style={[styles.optionCard, isDark && styles.optionCardDark]} onPress={handleGallery}>
            <LinearGradient colors={['#5856D6', '#AF52DE']} style={styles.optionGradient}>
              <Text style={styles.optionIcon}>🖼️</Text>
              <Text style={styles.optionLabel}>Gallery</Text>
            </LinearGradient>
          </Pressable>
          <Pressable style={[styles.optionCard, isDark && styles.optionCardDark]} onPress={handleEffects}>
            <LinearGradient colors={['#34C759', '#30D158']} style={styles.optionGradient}>
              <Text style={styles.optionIcon}>✨</Text>
              <Text style={styles.optionLabel}>Effects</Text>
            </LinearGradient>
          </Pressable>
        </View>
      </View>

      {/* Tools */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Editing Tools</Text>
        <View style={styles.toolsGrid}>
          <Pressable style={[styles.toolCard, isDark && styles.toolCardDark]} onPress={handleFilters}>
            <Text style={styles.toolIcon}>🎨</Text>
            <Text style={[styles.toolLabel, isDark && styles.textDark]}>Filters</Text>
            <Text style={[styles.toolDesc, isDark && styles.textSecondary]}>50+ filters</Text>
          </Pressable>
          <Pressable style={[styles.toolCard, isDark && styles.toolCardDark]} onPress={handleAudio}>
            <Text style={styles.toolIcon}>🎵</Text>
            <Text style={[styles.toolLabel, isDark && styles.textDark]}>Music</Text>
            <Text style={[styles.toolDesc, isDark && styles.textSecondary]}>Trending sounds</Text>
          </Pressable>
          <Pressable style={[styles.toolCard, isDark && styles.toolCardDark]}>
            <Text style={styles.toolIcon}>✂️</Text>
            <Text style={[styles.toolLabel, isDark && styles.textDark]}>Trim</Text>
            <Text style={[styles.toolDesc, isDark && styles.textSecondary]}>Cut clips</Text>
          </Pressable>
          <Pressable style={[styles.toolCard, isDark && styles.toolCardDark]}>
            <Text style={styles.toolIcon}>⚡</Text>
            <Text style={[styles.toolLabel, isDark && styles.textDark]}>Speed</Text>
            <Text style={[styles.toolDesc, isDark && styles.textSecondary]}>0.3x-3x</Text>
          </Pressable>
          <Pressable style={[styles.toolCard, isDark && styles.toolCardDark]}>
            <Text style={styles.toolIcon}>🔊</Text>
            <Text style={[styles.toolLabel, isDark && styles.textDark]}>Volume</Text>
            <Text style={[styles.toolDesc, isDark && styles.textSecondary]}>Adjust audio</Text>
          </Pressable>
          <Pressable style={[styles.toolCard, isDark && styles.toolCardDark]}>
            <Text style={styles.toolIcon}>🧹</Text>
            <Text style={[styles.toolLabel, isDark && styles.textDark]}>Stickers</Text>
            <Text style={[styles.toolDesc, isDark && styles.textSecondary]}>Fun effects</Text>
          </Pressable>
        </View>
      </View>

      {/* Caption Input */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Caption</Text>
        <View style={[styles.captionContainer, isDark && styles.captionContainerDark]}>
          <TextInput
            style={[styles.captionInput, isDark && styles.textDark]}
            placeholder="Write a caption..."
            placeholderTextColor="#8E8E93"
            value={caption}
            onChangeText={setCaption}
            multiline
            numberOfLines={4}
          />
          <Text style={[styles.hashtagHints, isDark && styles.textSecondary]}>
            #fyp #viral #trending #creatorx
          </Text>
        </View>
      </View>

      {/* Post Button */}
      <Animated.View style={[styles.postButtonContainer, animatedStyle]}>
        <Pressable style={[styles.postButton, isDark && styles.postButtonDark]} onPress={handlePost}>
          <LinearGradient colors={['#FF2D55', '#FF9500']} style={styles.postGradient}>
            <Text style={styles.postButtonText}>Post Video</Text>
          </LinearGradient>
        </Pressable>
      </Animated.View>

      {/* Additional Info */}
      <View style={[styles.infoCard, isDark && styles.infoCardDark]}>
        <Text style={[styles.infoTitle, isDark && styles.textDark]}>Posting Tips</Text>
        <Text style={[styles.infoText, isDark && styles.textSecondary]}>• Use trending sounds for more reach</Text>
        <Text style={[styles.infoText, isDark && styles.textSecondary]}>• Add 3-5 relevant hashtags</Text>
        <Text style={[styles.infoText, isDark && styles.textSecondary]}>• Engage with comments quickly</Text>
        <Text style={[styles.infoText, isDark && styles.textSecondary]}>• Post at peak hours</Text>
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
  section: { padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#000000', marginBottom: 16 },
  optionsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  optionCard: { flex: 1, marginHorizontal: 4, borderRadius: 16, overflow: 'hidden' },
  optionCardDark: { backgroundColor: '#1C1C1E' },
  optionGradient: { padding: 24, alignItems: 'center' },
  optionIcon: { fontSize: 36, marginBottom: 8 },
  optionLabel: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  toolsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  toolCard: { width: '31%', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 12, alignItems: 'center' },
  toolCardDark: { backgroundColor: '#1C1C1E' },
  toolIcon: { fontSize: 28, marginBottom: 8 },
  toolLabel: { fontSize: 14, fontWeight: '600', color: '#000000', textAlign: 'center' },
  toolDesc: { fontSize: 12, color: '#8E8E93', textAlign: 'center', marginTop: 4 },
  captionContainer: { backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16 },
  captionContainerDark: { backgroundColor: '#1C1C1E' },
  captionInput: { fontSize: 16, color: '#000000', minHeight: 100, textAlignVertical: 'top' },
  hashtagHints: { fontSize: 14, marginTop: 8 },
  postButtonContainer: { padding: 20 },
  postButton: { borderRadius: 16, overflow: 'hidden' },
  postButtonDark: { backgroundColor: '#FF375F' },
  postGradient: { padding: 18, alignItems: 'center' },
  postButtonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  infoCard: { margin: 20, padding: 20, backgroundColor: '#F2F2F7', borderRadius: 16 },
  infoCardDark: { backgroundColor: '#1C1C1E' },
  infoTitle: { fontSize: 18, fontWeight: '600', color: '#000000', marginBottom: 12 },
  infoText: { fontSize: 14, color: '#8E8E93', marginBottom: 8 },
});