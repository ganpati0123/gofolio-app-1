// Profile Edit Screen (Level 4) - Edit Profile Settings
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput, Image, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, FadeIn } from 'react-native-reanimated';
import { useDarkMode, useHaptics } from '../../../src/hooks';
import { currentUser } from '../../../src/constants';

export default function EditProfileScreen() {
  const { isDark } = useDarkMode();
  const { light, medium } = useHaptics();
  const router = useRouter();
  const [displayName, setDisplayName] = useState(currentUser.displayName);
  const [username, setUsername] = useState(currentUser.username);
  const [bio, setBio] = useState(currentUser.bio);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleSave = async () => {
    await medium();
    scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
    setTimeout(() => { scale.value = withSpring(1, { damping: 15, stiffness: 150 }); }, 100);
    Alert.alert('Success', 'Profile updated successfully!', [{ text: 'OK', onPress: () => router.back() }]);
  };

  const handleCancel = async () => {
    await light();
    router.back();
  };

  return (
    <ScrollView style={[styles.container, isDark && styles.containerDark]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Pressable onPress={handleCancel}><Text style={styles.cancelText}>Cancel</Text></Pressable>
        <Text style={[styles.title, isDark && styles.textDark]}>Edit Profile</Text>
        <Pressable onPress={handleSave}><Text style={styles.saveText}>Save</Text></Pressable>
      </View>

      {/* Avatar Section */}
      <View style={styles.avatarSection}>
        <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
        <Pressable style={styles.changePhoto}>
          <Text style={styles.changePhotoText}>Change Photo</Text>
        </Pressable>
      </View>

      {/* Form Fields */}
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={[styles.label, isDark && styles.textDark]}>Display Name</Text>
          <TextInput
            style={[styles.input, isDark && styles.inputDark]}
            value={displayName}
            onChangeText={setDisplayName}
            placeholder="Enter display name"
            placeholderTextColor="#8E8E93"
          />
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, isDark && styles.textDark]}>Username</Text>
          <View style={styles.usernameContainer}>
            <Text style={styles.usernamePrefix}>@</Text>
            <TextInput
              style={[styles.input, styles.usernameInput, isDark && styles.inputDark]}
              value={username}
              onChangeText={setUsername}
              placeholder="username"
              placeholderTextColor="#8E8E93"
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={[styles.label, isDark && styles.textDark]}>Bio</Text>
          <TextInput
            style={[styles.input, styles.bioInput, isDark && styles.inputDark]}
            value={bio}
            onChangeText={setBio}
            placeholder="Tell us about yourself"
            placeholderTextColor="#8E8E93"
            multiline
            numberOfLines={4}
            maxLength={150}
          />
          <Text style={styles.charCount}>{bio.length}/150</Text>
        </View>
      </View>

      {/* Links Section */}
      <View style={styles.form}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Links</Text>
        <Pressable style={[styles.linkItem, isDark && styles.linkItemDark]}>
          <Text style={styles.linkIcon}>📷</Text>
          <Text style={[styles.linkText, isDark && styles.textDark]}>Instagram</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
        <Pressable style={[styles.linkItem, isDark && styles.linkItemDark]}>
          <Text style={styles.linkIcon}>🐦</Text>
          <Text style={[styles.linkText, isDark && styles.textDark]}>Twitter</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
        <Pressable style={[styles.linkItem, isDark && styles.linkItemDark]}>
          <Text style={styles.linkIcon}>📺</Text>
          <Text style={[styles.linkText, isDark && styles.textDark]}>YouTube</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
        <Pressable style={[styles.linkItem, isDark && styles.linkItemDark]}>
          <Text style={styles.linkIcon}>🌐</Text>
          <Text style={[styles.linkText, isDark && styles.textDark]}>Website</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
      </View>

      {/* Additional Options */}
      <View style={styles.form}>
        <Text style={[styles.sectionTitle, isDark && styles.textDark]}>Additional</Text>
        <Pressable style={[styles.optionItem, isDark && styles.optionItemDark]}>
          <Text style={[styles.optionText, isDark && styles.textDark]}>Privacy Settings</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
        <Pressable style={[styles.optionItem, isDark && styles.optionItemDark]}>
          <Text style={[styles.optionText, isDark && styles.textDark]}>Account Security</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
        <Pressable style={[styles.optionItem, isDark && styles.optionItemDark]}>
          <Text style={[styles.optionText, isDark && styles.textDark]}>Two-Factor Authentication</Text>
          <Text style={styles.linkChevron}>›</Text>
        </Pressable>
      </View>

      {/* Danger Zone */}
      <View style={[styles.dangerZone, isDark && styles.dangerZoneDark]}>
        <Text style={styles.dangerTitle}>Danger Zone</Text>
        <Pressable style={styles.deleteButton}>
          <Text style={styles.deleteText}>Delete Account</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  containerDark: { backgroundColor: '#000000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 60 },
  cancelText: { fontSize: 16, color: '#FF2D55' },
  title: { fontSize: 18, fontWeight: '600', color: '#000000' },
  saveText: { fontSize: 16, fontWeight: '600', color: '#FF2D55' },
  textDark: { color: '#FFFFFF' },
  textSecondary: { color: '#8E8E93' },
  avatarSection: { alignItems: 'center', paddingVertical: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  changePhoto: { marginTop: 12 },
  changePhotoText: { fontSize: 16, color: '#FF2D55', fontWeight: '600' },
  form: { padding: 20, borderTopWidth: 1, borderTopColor: '#E5E5EA' },
  field: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '500', color: '#000000', marginBottom: 8 },
  input: { backgroundColor: '#F2F2F7', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, color: '#000000' },
  inputDark: { backgroundColor: '#1C1C1E', color: '#FFFFFF' },
  usernameContainer: { flexDirection: 'row', alignItems: 'center' },
  usernamePrefix: { fontSize: 16, color: '#8E8E93', marginRight: 4 },
  usernameInput: { flex: 1 },
  bioInput: { minHeight: 100, textAlignVertical: 'top' },
  charCount: { textAlign: 'right', fontSize: 12, color: '#8E8E93', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#000000', marginBottom: 16 },
  linkItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F2F2F7', borderRadius: 12, padding: 16, marginBottom: 8 },
  linkItemDark: { backgroundColor: '#1C1C1E' },
  linkIcon: { fontSize: 20, marginRight: 12 },
  linkText: { flex: 1, fontSize: 16, color: '#000000' },
  linkChevron: { fontSize: 24, color: '#8E8E93' },
  optionItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16 },
  optionItemDark: {},
  optionText: { fontSize: 16, color: '#000000' },
  dangerZone: { margin: 20, padding: 20, backgroundColor: '#FFF0F0', borderRadius: 16, borderWidth: 1, borderColor: '#FF3B30' },
  dangerZoneDark: { backgroundColor: '#1C1C1E', borderColor: '#FF453A' },
  dangerTitle: { fontSize: 16, fontWeight: '600', color: '#FF3B30', marginBottom: 12 },
  deleteButton: { backgroundColor: '#FF3B30', borderRadius: 12, padding: 16, alignItems: 'center' },
  deleteText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});
