import React, { useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { ScreenProps, chatRoute } from '../navigation/types';
import Avatar from '../components/Avatar';
import { listTime } from '../utils/time';
import { Chat, Message } from '../data/sampleData';

type Row = { kind: 'chat'; chat: Chat } | { kind: 'message'; chat: Chat; message: Message };

// Screen 5: filters the local chats and messages while the user types
export default function GlobalSearchScreen({ navigation }: ScreenProps<'GlobalSearch'>) {
  const { colors, chats, contacts, senderName, markRead } = useApp();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  let sections: { title: string; data: Row[] }[] = [];

  if (q) {
    // chats whose name (or the contact's username) matches
    const chatRows: Row[] = chats
      .filter((c) => {
        const contact = c.contactId ? contacts.find((x) => x.id === c.contactId) : undefined;
        return c.title.toLowerCase().includes(q) || (contact && contact.username.toLowerCase().includes(q));
      })
      .map((chat) => ({ kind: 'chat', chat }));

    // messages that contain the text
    const messageRows: Row[] = [];
    chats.forEach((chat) =>
      chat.messages.forEach((message) => {
        const text = (message.text ?? message.caption ?? '').toLowerCase();
        if (!message.service && text.includes(q)) messageRows.push({ kind: 'message', chat, message });
      })
    );
    messageRows.sort((a, b) => (b.kind === 'message' && a.kind === 'message' ? b.message.time - a.message.time : 0));

    if (chatRows.length) sections.push({ title: 'Chats', data: chatRows });
    if (messageRows.length) sections.push({ title: 'Messages', data: messageRows });
  }

  function open(chat: Chat) {
    markRead(chat.id);
    navigation.navigate(chatRoute(chat.type), { chatId: chat.id });
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={[styles.bar, { backgroundColor: colors.header, paddingTop: insets.top }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search"
          placeholderTextColor="#ffffff99"
          autoFocus
          style={styles.input}
        />
        {query ? (
          <Pressable onPress={() => setQuery('')} style={styles.back}>
            <Ionicons name="close" size={24} color="#fff" />
          </Pressable>
        ) : null}
      </View>

      <SectionList
        sections={sections}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(row, i) => (row.kind === 'chat' ? row.chat.id : row.message.id) + i}
        renderSectionHeader={({ section }) => (
          <Text style={[styles.header, { color: colors.accent, backgroundColor: colors.section }]}>{section.title}</Text>
        )}
        renderItem={({ item }) => (
          <Pressable onPress={() => open(item.chat)} android_ripple={{ color: colors.divider }} style={styles.row}>
            <Avatar title={item.chat.title} colorKey={item.chat.id} size={46} />
            <View style={[styles.rowBody, { borderBottomColor: colors.divider }]}>
              <View style={{ flexDirection: 'row' }}>
                <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
                  {item.chat.title}
                </Text>
                {item.kind === 'message' && <Text style={{ color: colors.subtext, fontSize: 13 }}>{listTime(item.message.time)}</Text>}
              </View>
              <Text style={{ color: colors.subtext, fontSize: 14 }} numberOfLines={1}>
                {item.kind === 'message'
                  ? `${item.message.senderId === 'me' ? 'You' : senderName(item.message.senderId).split(' ')[0]}: ${item.message.text ?? item.message.caption}`
                  : item.chat.type === 'private'
                  ? 'private chat'
                  : item.chat.type}
              </Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search" size={60} color={colors.mutedBadge} />
            <Text style={{ color: colors.subtext, marginTop: 12, fontSize: 15 }}>
              {q ? 'No results' : 'Search chats and messages'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', elevation: 4, paddingBottom: 4 },
  back: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, color: '#fff', fontSize: 18, height: 52 },
  header: { fontSize: 14, fontWeight: '600', paddingHorizontal: 16, paddingVertical: 7 },
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: 14, height: 66 },
  rowBody: { flex: 1, marginLeft: 12, height: '100%', justifyContent: 'center', paddingRight: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  name: { flex: 1, fontSize: 16, fontWeight: '600', marginBottom: 2 },
  empty: { alignItems: 'center', marginTop: 120 },
});
