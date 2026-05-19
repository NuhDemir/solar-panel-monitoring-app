/**
 * AI Chat Modal - Chat Interface for SolarGPT
 */

import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  Modal, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  FlatList, 
  KeyboardAvoidingView, 
  Platform,
  ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, PaperPlaneRight, Robot, User } from 'phosphor-react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../../core/theme';
import { useChat } from '../hooks/useChat';

const ChatBubble = ({ message }) => {
  const isAi = message.sender === 'ai';
  return (
    <View style={[
      styles.bubbleRow, 
      isAi ? styles.bubbleRowAi : styles.bubbleRowUser
    ]}>
      {isAi && (
        <View style={styles.bubbleAvatar}>
          <Robot size={16} color={colors.neutral.white} weight="fill" />
        </View>
      )}
      
      <View style={[
        styles.bubble,
        isAi ? styles.bubbleAi : styles.bubbleUser,
        message.isError && styles.bubbleError
      ]}>
        <Text style={[
          styles.bubbleText,
          isAi ? styles.bubbleTextAi : styles.bubbleTextUser
        ]}>
          {message.text}
        </Text>
      </View>
    </View>
  );
};

const AiChatModal = ({ visible, onClose }) => {
  const { messages, loading, sendMessage } = useChat();
  const [inputText, setInputText] = React.useState('');
  const flatListRef = useRef(null);

  const handleSend = () => {
    if (inputText.trim()) {
      sendMessage(inputText);
      setInputText('');
    }
  };

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 200);
    }
  }, [messages]);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <Robot size={24} color={colors.ai.main} weight="duotone" />
            <Text style={styles.headerTitle}>SolarGPT Asistan</Text>
          </View>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color={colors.neutral.text} />
          </TouchableOpacity>
        </View>

        {/* Chat List */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <ChatBubble message={item} />}
          contentContainerStyle={styles.listContent}
          style={styles.list}
        />

        {/* Input Area */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
        >
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Sorunuzu yazın..."
              placeholderTextColor={colors.neutral.textSecondary}
              value={inputText}
              onChangeText={setInputText}
              multiline
            />
            <TouchableOpacity 
              style={[styles.sendButton, (!inputText.trim() || loading) && styles.sendButtonDisabled]}
              onPress={handleSend}
              disabled={!inputText.trim() || loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color={colors.neutral.white} />
              ) : (
                <PaperPlaneRight size={20} color={colors.neutral.white} weight="fill" />
              )}
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.neutral.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral.border,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  headerTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.neutral.text,
  },
  closeButton: {
    padding: 4,
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: spacing.md,
    gap: spacing.md,
  },
  bubbleRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
    alignItems: 'flex-end',
  },
  bubbleRowUser: {
    justifyContent: 'flex-end',
  },
  bubbleRowAi: {
    justifyContent: 'flex-start',
  },
  bubbleAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.ai.main,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 4,
  },
  bubble: {
    maxWidth: '80%',
    padding: spacing.md,
    borderRadius: 20,
    ...shadows.sm,
  },
  bubbleUser: {
    backgroundColor: colors.primary.main,
    borderBottomRightRadius: 4,
  },
  bubbleAi: {
    backgroundColor: colors.neutral.surface,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  bubbleError: {
    backgroundColor: colors.error.light,
    borderColor: colors.error.main,
  },
  bubbleText: {
    fontSize: typography.fontSize.md,
    lineHeight: 20,
  },
  bubbleTextUser: {
    color: colors.neutral.white,
  },
  bubbleTextAi: {
    color: colors.neutral.text,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.neutral.border,
    backgroundColor: colors.neutral.surface,
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.neutral.background,
    borderRadius: 20,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    maxHeight: 100,
    color: colors.neutral.text,
    borderWidth: 1,
    borderColor: colors.neutral.border,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary.main,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.neutral.textSecondary,
    opacity: 0.5,
  },
});

export default AiChatModal;
