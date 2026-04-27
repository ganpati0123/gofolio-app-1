// Create Record Screen (Level 2) - Recording Interface
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { useDarkMode, useHaptics } from '../../../src/hooks';
import { LayoutConstants } from '../../../src/constants';

const { width, height } = Dimensions.get('window');

export default function RecordScreen() {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = async () => {
    await medium();
    setRecording(true);
    timerRef.current = setInterval(() => setTimer(t => t + 1), 1000);
  };

  const stopRecording = async () => {
    await light();
    setRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    router.push('/create/edit');
  };

  const formatTime = (s: number) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2,'0')}`;

  return (
    <View style={[styles.container, isDark && styles.containerDark]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}><Text style={styles.close}>✕</Text></Pressable>
        <Text style={[styles.title, isDark && styles.textDark]}>{formatTime(timer)}</Text>
        <View style={{ width: 40 }} />
      </View>
      <View style={styles.camera}>
        <Text style={styles.cameraText}>[Camera Feed]</Text>
        {recording && <View style={styles.recording}><View style={styles.recDot} /><Text style={styles.recText}>REC</Text></View>}
      </View>
      <View style={styles.controls}>
        <Pressable style={styles.flip}><Text>🔄</Text></Pressable>
        <Pressable style={[styles.recordBtn, recording && styles.recordBtnActive]} onPress={recording ? stopRecording : startRecording}>
          <View style={[styles.recordInner, recording && styles.recordInnerActive]} />
        </Pressable>
        <Pressable style={styles.gallery}><Text>🖼️</Text></Pressable>
      </View>
      <View style={styles.filters}>
        <Pressable style={styles.filter}><Text style={styles.filterEmoji}>✨</Text></Pressable>
        <Pressable style={styles.filter}><Text style={styles.filterEmoji}>🔥</Text></Pressable>
        <Pressable style={styles.filter}><Text style={styles.filterEmoji}>🎨</Text></Pressable>
        <Pressable style={styles.filter}><Text style={styles.filterEmoji}>👁️</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  containerDark: { backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50 },
  close: { fontSize: 24, color: '#FFF' },
  title: { fontSize: 24, fontWeight: '700', color: '#FFF' },
  textDark: { color: '#FFF' },
  camera: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1C1C1E' },
  cameraText: { color: '#8E8E93', fontSize: 16 },
  recording: { flexDirection: 'row', alignItems: 'center', position: 'absolute', top: 20 },
  recDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#FF3B30', marginRight: 8 },
  recText: { color: '#FF3B30', fontSize: 14, fontWeight: '700' },
  controls: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', padding: 20, paddingBottom: 40 },
  flip: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' },
  recordBtn: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', borderWidth: 4, borderColor: '#8E8E93' },
  recordBtnActive: { borderColor: '#FF3B30' },
  recordInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FF3B30' },
  recordInnerActive: { width: 30, height: 30, borderRadius: 4 },
  gallery: { width: 50, height: 50, borderRadius: 8, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' },
  filters: { flexDirection: 'row', justifyContent: 'space-around', paddingBottom: 20 },
  filter: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#2C2C2E', alignItems: 'center', justifyContent: 'center' },
  filterEmoji: { fontSize: 24 },
});
