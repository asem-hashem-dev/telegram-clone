import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';

// The message box at the bottom of a chat.
// While the box is empty it shows a mic, when you type it becomes a send button.
export default function Composer({ onSend }: { onSend: (text: string) => void }) {
  const { colors, textSize } = useApp();
  const insets = useSafeAreaInsets();
  const [text, setText] = useState('');

  function send() {
    const clean = text.trim();
    if (!clean) return;
    onSend(clean);
    setText('');
  }

  return (
    <View style={[styles.bar, { backgroundColor: colors.card, paddingBottom: Math.max(insets.bottom, 6) }]}>
      <Ionicons name="happy-outline" size={26} color={colors.subtext} style={styles.icon} />
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Message"
        placeholderTextColor={colors.subtext}
        multiline
        style={[styles.input, { color: colors.text, fontSize: textSize }]}
      />
      {text.trim() ? (
        <Pressable onPress={send} hitSlop={8} style={styles.icon}>
          <Ionicons name="send" size={24} color={colors.accent} />
        </Pressable>
      ) : (
        <>
          <Ionicons name="attach" size={26} color={colors.subtext} style={[styles.icon, { transform: [{ rotate: '45deg' }] }]} />
          <Ionicons name="mic-outline" size={26} color={colors.subtext} style={styles.icon} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'flex-end', paddingTop: 6, paddingHorizontal: 6 },
  icon: { padding: 8 },
  input: { flex: 1, maxHeight: 120, paddingVertical: 8, paddingHorizontal: 4 },
});
