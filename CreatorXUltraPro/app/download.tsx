// GoFolio — APK Download / Premium Landing screen.
//
// Surfaces the production-signed Android APK download link inside the app
// (so users can share / re-install on other devices) and showcases the
// "Max Level" premium branding (logo, gradient hero, version badge).
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  ScrollView,
  Linking,
  Share,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Constants from 'expo-constants';
import { useRouter, Stack } from 'expo-router';

const DEFAULT_APK_URL = 'https://gofile.io/d/FdKXjM';
const APK_URL: string =
  (Constants.expoConfig?.extra as { apkDownloadUrl?: string } | undefined)
    ?.apkDownloadUrl ?? DEFAULT_APK_URL;
const APK_VERSION: string =
  (Constants.expoConfig?.extra as { apkVersion?: string } | undefined)
    ?.apkVersion ?? '1.0.0';

export default function DownloadScreen() {
  const router = useRouter();

  const onDownload = async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {
      // haptics unsupported on web — ignore.
    }
    Linking.openURL(APK_URL).catch(() => {});
  };

  const onShare = async () => {
    try {
      await Haptics.selectionAsync();
    } catch {
      // ignore
    }
    Share.share({
      message: `GoFolio · Max Level — get the Android app: ${APK_URL}`,
      url: APK_URL,
      title: 'GoFolio · Max Level APK',
    }).catch(() => {});
  };

  const onCopy = async () => {
    try {
      await Haptics.selectionAsync();
    } catch {
      // ignore
    }
    Linking.openURL(APK_URL).catch(() => {});
  };

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ title: 'Download · GoFolio', headerShown: false }} />
      <LinearGradient
        colors={['#080C20', '#121840', '#202C6E']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Pressable style={styles.back} onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        <View style={styles.heroWrap}>
          <View style={styles.glow} />
          <Image
            source={require('../assets/images/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.brand}>GoFolio</Text>
        <Text style={styles.tagline}>MAX LEVEL · CREATOR PORTFOLIO</Text>

        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>v{APK_VERSION}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Signed APK</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Offline-Ready</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>arm64 · armv7</Text>
          </View>
        </View>

        <Pressable style={styles.cta} onPress={onDownload}>
          <LinearGradient
            colors={['#FFDE78', '#F4B840', '#B47818']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaGradient}
          >
            <Text style={styles.ctaText}>⬇  Download APK</Text>
          </LinearGradient>
        </Pressable>

        <View style={styles.row}>
          <Pressable style={styles.secondary} onPress={onShare}>
            <Text style={styles.secondaryText}>Share Link</Text>
          </Pressable>
          <Pressable style={styles.secondary} onPress={onCopy}>
            <Text style={styles.secondaryText}>Open in Browser</Text>
          </Pressable>
        </View>

        <Text style={styles.url} numberOfLines={2}>
          {APK_URL}
        </Text>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>Production build</Text>
          <Text style={styles.featureBody}>
            • Bundled JS (no Metro / dev server){'\n'}
            • dev=false · minify · R8 shrink{'\n'}
            • Hermes engine{'\n'}
            • Signed with release keystore{'\n'}
            • Works fully offline
          </Text>
        </View>

        <Text style={styles.footer}>
          {Platform.OS === 'android'
            ? 'Tip: enable "Install unknown apps" for your browser to install the APK.'
            : 'Open this screen on Android to install the APK.'}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#080C20' },
  scroll: { padding: 24, paddingTop: 60, alignItems: 'center', paddingBottom: 60 },
  back: { alignSelf: 'flex-start', padding: 8, marginBottom: 8 },
  backText: { color: '#FFDE78', fontSize: 16, fontWeight: '600' },
  heroWrap: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  glow: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#F4B840',
    opacity: 0.18,
  },
  logo: { width: 180, height: 180, borderRadius: 36 },
  brand: {
    fontSize: 44,
    fontWeight: '900',
    color: '#FFDE78',
    letterSpacing: 1,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  tagline: {
    color: '#FFFFFF',
    opacity: 0.75,
    letterSpacing: 4,
    marginTop: 4,
    marginBottom: 20,
    fontSize: 12,
    fontWeight: '600',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 28,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,222,120,0.4)',
    backgroundColor: 'rgba(255,222,120,0.08)',
    margin: 4,
  },
  badgeText: { color: '#FFDE78', fontSize: 12, fontWeight: '700' },
  cta: {
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#F4B840',
    shadowOpacity: 0.6,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
  },
  ctaGradient: { paddingVertical: 18, alignItems: 'center', justifyContent: 'center' },
  ctaText: { color: '#080C20', fontSize: 18, fontWeight: '900', letterSpacing: 1 },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
    marginBottom: 18,
    alignSelf: 'stretch',
    justifyContent: 'space-between',
  },
  secondary: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    marginHorizontal: 4,
  },
  secondaryText: { color: '#FFFFFF', fontWeight: '700' },
  url: {
    color: 'rgba(255,255,255,0.55)',
    marginBottom: 24,
    fontSize: 12,
    textAlign: 'center',
  },
  featureCard: {
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,222,120,0.25)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
  },
  featureTitle: {
    color: '#FFDE78',
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 8,
  },
  featureBody: { color: '#E6E9F5', fontSize: 14, lineHeight: 22 },
  footer: { color: 'rgba(255,255,255,0.45)', fontSize: 12, textAlign: 'center' },
});
