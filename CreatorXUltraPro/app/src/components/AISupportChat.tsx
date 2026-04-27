// CreatorX Ultra Pro - AI Support Chat Component

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useDarkMode, useAIAssistant } from '../../hooks';
import { LayoutConstants, AnimationConfig } from '../../constants';
import { AIChatMessage } from '../../types';
import { GlassCard } from './GlassCard';

interface AISupportChatProps {
  visible: boolean;
  onClose: () => void;
}

export const AISupportChat: React.FC<AISupportChatProps> = ({ visible, onClose }) => {
  const { isDark } = useDarkMode();
  const { messages, isLoading, suggestions, sendMessage, clearMessages } = useAIAssistant();
  const [inputText, setInputText] = useState('');

  const handleSend = useCallback(async () => {
    if (!inputText.trim()) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await sendMessage(inputText);
    setInputText('');
  }, [inputText, sendMessage]);

  const handleSuggestionPress = useCallback(
    async (text: string) => {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      await sendMessage(text);
    },
    [sendMessage]
  );

  const handleClose = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    clearMessages();
    onClose();
  }, [clearMessages, onClose]);

  const renderMessage = ({ item }: { item: AIChatMessage }) => (
    <View
      style={[
        styles.messageContainer,
        item.role === 'user'
          ? styles.userMessageContainer
          : styles.assistantMessageContainer,
      ]}
    >
      <Animated.View
        entering={FadeIn.duration(AnimationConfig.normal)}
        style={[
          styles.messageBubble,
          item.role === 'user' ? styles.userBubble : styles.assistantBubble,
        ]}
      >
        <Text
          style={[
            styles.messageText,
            item.role === 'user'
              ? styles.userMessageText
              : styles.assistantMessageText,
          ]}
        >
          {item.text}
        </Text>
      </Animated.View>
    </View>
  );

  if (!visible) return null;

  return (
    <Animated.View
      entering={FadeIn.duration(AnimationConfig.normal)}
      exiting={FadeOut.duration(AnimationConfig.fast)}
      style={[styles.container, isDark && styles.containerDark]}
    >
      <BlurView intensity={50} tint={isDark ? 'dark' : 'light'} style={styles.blur}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <View style={[styles.header, isDark && styles.headerDark]}>
            <Text style={[styles.headerTitle, isDark && styles.textDark]}>
              AI Assistant
            </Text>
            <Pressable onPress={handleClose} style={styles.closeButton}>
              <Text style={[styles.closeText, isDark && styles.textDark]}>
                ✕
              </Text>
            </Pressable>
          </View>

          <FlatList
            data={messages}
            renderItem={renderMessage}
            keyExtractor={(item) => item.id}
            style={styles.messagesList}
            contentContainerStyle={styles.messagesContent}
          />

          {messages.length <= 1 && (
            <View style={styles.suggestionsContainer}>
              {suggestions.map((suggestion) => (
                <Pressable
                  key={suggestion.id}
                  style={[styles.suggestionChip, isDark && styles.chipDark]}
                  onPress={() => handleSuggestionPress(suggestion.text)}
                >
                  <Text
                    style={[styles.suggestionText, isDark && styles.textDark]}
                  >
                    {suggestion.text}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}

          <View style={[styles.inputContainer, isDark && styles.inputDark]}>
            <TextInput
              style={[styles.input, isDark && styles.textDark]}
              placeholder="Ask me anything..."
              placeholderTextColor={isDark ? '#8E8E93' : '#8E8E93'}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
            <Pressable
              style={[styles.sendButton, isDark && styles.sendButtonDark]}
              onPress={handleSend}
              disabled={!inputText.trim()}
            >
              <Text style={styles.sendButtonText}>Send</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </BlurView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    bottom: LayoutConstants.tabBarHeight,
    left: 0,
    right: 0,
    height: '60%',
    borderTopLeftRadius: LayoutConstants.borderRadius.xlarge,
    borderTopRightRadius: LayoutConstants.borderRadius.xlarge,
    overflow: 'hidden',
  },
  containerDark: {
    backgroundColor: '#1C1C1E',
  },
  blur: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: LayoutConstants.screenPadding,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerDark: {
    borderBottomColor: '#38383A',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  textDark: {
    color: '#FFFFFF',
  },
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 18,
    color: '#000000',
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: LayoutConstants.screenPadding,
  },
  messageContainer: {
    marginBottom: 12,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  assistantMessageContainer: {
    alignItems: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: LayoutConstants.borderRadius.large,
  },
  userBubble: {
    backgroundColor: '#FF2D55',
  },
  assistantBubble: {
    backgroundColor: '#F2F2F7',
  },
  messageText: {
    fontSize: 15,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  assistantMessageText: {
    color: '#000000',
  },
  suggestionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: LayoutConstants.screenPadding,
    gap: 8,
  },
  suggestionChip: {
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: LayoutConstants.borderRadius.round,
  },
  chipDark: {
    backgroundColor: '#2C2C2E',
  },
  suggestionText: {
    fontSize: 13,
    color: '#000000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: LayoutConstants.screenPadding,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    gap: 8,
  },
  inputDark: {
    borderTopColor: '#38383A',
  },
  input: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: LayoutConstants.borderRadius.large,
    fontSize: 15,
    color: '#000000',
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: '#FF2D55',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: LayoutConstants.borderRadius.large,
  },
  sendButtonDark: {
    backgroundColor: '#FF375F',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});

export default AISupportChat;