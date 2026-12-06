import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useChat } from '../hooks/useChat';
import { sendMessage } from '../lib/chat';
import { askNotificationPermission } from '../lib/notifications';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';

type Props = {
  eventId: number;
  eventTitle: string;
};

export function ChatPanel({ eventId, eventTitle }: Props) {
  const { user } = useAuth();
  const { messages, status } = useChat(eventId, eventTitle);
  const [text, setText] = useState('');

  useEffect(() => {
    askNotificationPermission();
}, []);

  const handleSend = async () => {
    const trimmed = text.trim();

    if (!trimmed) {
      return;
    }

    await sendMessage(eventId, trimmed);
    setText('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Live chat</Text>
            {user ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Write a message"
            placeholderTextColor="#888"
            value={text}
            onChangeText={setText}
            maxLength={200}
          />

          <Pressable
            style={[
              styles.button,
              !text.trim() && styles.disabled,
            ]}
            onPress={handleSend}
            disabled={!text.trim()}
          >
            <Text style={styles.buttonText}>Send</Text>
          </Pressable>
        </>
      ) : (
        <Pressable
          style={styles.button}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.buttonText}>Sign in to chat</Text>
        </Pressable>
      )}

      {status === 'connecting' && (
        <Text>Connecting</Text>
      )}

      {status === 'error' && (
        <Text>Chat unavailable</Text>
      )}

      {status === 'live' && messages.length === 0 && (
        <Text>No messages yet</Text>
      )}

      {[...messages].reverse().map((message) => (
        <View key={message.id} style={styles.message}>
          <Text style={styles.messageText}>
            {message.author}: {message.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    gap: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    minHeight: 44,
    color: '#111',
  },
  button: {
    backgroundColor: '#111',
    minHeight: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  message: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 8,
  },
  messageText: {
    fontSize: 14,
    color: '#111',
  },
});