import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Chat } from '../data/sampleData';
import { useApp } from '../store/AppContext';
import { listTime } from '../utils/time';
import Avatar from './Avatar';

// One conversation in the chat list: avatar, name, last message, time, badge.
export default function ChatRow({ chat, onPress }: { chat: Chat; onPress: () => void }) {
  const { colors, senderName, getContact } = useApp();
  const last = chat.messages[chat.messages.length - 1];
  const contact = chat.contactId ? getContact(chat.contactId) : undefined;

  let preview = '';
  if (last) {
    preview = last.image ? `🖼 ${last.caption ?? 'Photo'}` : last.text ?? '';
  }
  // in groups Telegram writes who sent the last message
  let who = '';
  if (last && !last.service && chat.type === 'group') {
    who = last.senderId === 'me' ? 'You' : senderName(last.senderId).split(' ')[0];
  }

  const unread = chat.unread ?? 0;

  return (
    <Pressable onPress={onPress} android_ripple={{ color: colors.divider }} style={[styles.row, { backgroundColor: colors.bg }]}>
      <Avatar title={chat.title} colorKey={chat.id} size={54} online={contact?.status === 'online'} />
      <View style={[styles.body, { borderBottomColor: colors.divider }]}>
        <View style={styles.line}>
          {chat.type === 'group' && <Ionicons name="people" size={15} color={colors.text} style={styles.typeIcon} />}
          {chat.type === 'channel' && <Ionicons name="megaphone" size={15} color={colors.text} style={styles.typeIcon} />}
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {chat.title}
          </Text>
          {chat.muted && <Ionicons name="volume-mute" size={15} color={colors.subtext} style={{ marginLeft: 4 }} />}
          <View style={{ flex: 1 }} />
          {last?.senderId === 'me' && !last.service && (
            <Ionicons name={last.read ? 'checkmark-done' : 'checkmark'} size={17} color={colors.accent} style={{ marginRight: 4 }} />
          )}
          {last && <Text style={[styles.time, { color: colors.subtext }]}>{listTime(last.time)}</Text>}
        </View>

        <View style={styles.line}>
          <Text style={[styles.preview, { color: colors.subtext }]} numberOfLines={1}>
            {who ? <Text style={{ color: colors.accent }}>{who}: </Text> : null}
            {preview}
          </Text>
          {unread > 0 ? (
            <View style={[styles.badge, { backgroundColor: chat.muted ? colors.mutedBadge : colors.accent }]}>
              <Text style={styles.badgeText}>{unread}</Text>
            </View>
          ) : chat.pinned ? (
            <Ionicons name="pin" size={18} color={colors.mutedBadge} style={{ transform: [{ rotate: '45deg' }] }} />
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingLeft: 12, height: 76 },
  body: { flex: 1, marginLeft: 12, height: '100%', justifyContent: 'center', paddingRight: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  line: { flexDirection: 'row', alignItems: 'center', marginVertical: 2 },
  typeIcon: { marginRight: 4 },
  name: { fontSize: 16.5, fontWeight: '600', flexShrink: 1 },
  time: { fontSize: 13 },
  preview: { flex: 1, fontSize: 15, marginRight: 8 },
  badge: { minWidth: 23, height: 23, borderRadius: 12, paddingHorizontal: 6, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
