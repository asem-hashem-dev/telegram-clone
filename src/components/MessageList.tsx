import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Chat } from '../data/sampleData';
import { useApp } from '../store/AppContext';
import { NAME_COLORS, colorIndex } from '../theme/colors';
import { dayTitle, isNewDay } from '../utils/time';
import Avatar from './Avatar';
import MessageBubble from './MessageBubble';
import { DateChip } from './ui';

type Item =
  | { kind: 'date'; id: string; title: string }
  | { kind: 'service'; id: string; text: string }
  | { kind: 'message'; id: string; index: number };

// Messages of one chat with date separators.
// In groups it also shows the sender name (with its own color) and avatar.
export default function MessageList({ chat, onOpenImage }: { chat: Chat; onOpenImage: (messageId: string) => void }) {
  const { colors, textSize, senderName } = useApp();
  const isGroup = chat.type === 'group';

  // build the rows in time order, then reverse them for the inverted list
  const items: Item[] = [];
  chat.messages.forEach((m, index) => {
    if (isNewDay(chat.messages[index - 1]?.time, m.time)) items.push({ kind: 'date', id: `d${m.id}`, title: dayTitle(m.time) });
    if (m.service) items.push({ kind: 'service', id: m.id, text: m.text ?? '' });
    else items.push({ kind: 'message', id: m.id, index });
  });

  // a new chat with no messages: a plain centered note
  // (inside the inverted list it would show upside down)
  if (items.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.chatBg }]}>
        <Text style={styles.emptyText}>No messages here yet...</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={{ flex: 1, backgroundColor: colors.chatBg }}
      contentContainerStyle={{ paddingVertical: 8 }}
      data={items.reverse()}
      inverted // newest message stays at the bottom
      keyExtractor={(it) => it.id}
      renderItem={({ item }) => {
        if (item.kind === 'date') return <DateChip title={item.title} />;
        if (item.kind === 'service') return <DateChip title={item.text} />;

        const m = chat.messages[item.index];
        const next = chat.messages[item.index + 1];
        const outgoing = m.senderId === 'me';
        const lastOfRun = !next || next.senderId !== m.senderId || next.service;
        const firstOfRun = item.index === 0 || chat.messages[item.index - 1].senderId !== m.senderId;
        const color = NAME_COLORS[colorIndex(m.senderId)];

        const bubble = (
          <MessageBubble
            message={m}
            outgoing={outgoing}
            colors={colors}
            fontSize={textSize}
            senderName={isGroup && !outgoing && firstOfRun ? senderName(m.senderId) : undefined}
            senderColor={color}
            onImagePress={() => onOpenImage(m.id)}
          />
        );

        if (!isGroup || outgoing) return bubble;

        // group: small avatar next to the last bubble of each sender
        return (
          <View style={styles.groupRow}>
            <View style={styles.avatarSlot}>{lastOfRun ? <Avatar title={senderName(m.senderId)} colorKey={m.senderId} size={36} /> : null}</View>
            <View style={{ flex: 1, marginLeft: -6 }}>{bubble}</View>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  groupRow: { flexDirection: 'row', alignItems: 'flex-end' },
  avatarSlot: { width: 44, alignItems: 'flex-end', marginBottom: 2 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { backgroundColor: 'rgba(0,0,0,0.25)', color: '#fff', padding: 12, borderRadius: 14, overflow: 'hidden' },
});
