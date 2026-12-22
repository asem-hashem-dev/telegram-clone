import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Contact, contactName } from '../data/sampleData';
import { useApp } from '../store/AppContext';
import Avatar from './Avatar';

// avatar + name + status, used in Contacts, New Message, group members
export default function ContactRow({
  contact,
  onPress,
  right,
  note,
}: {
  contact: Contact;
  onPress?: () => void;
  right?: React.ReactNode;
  note?: string; // e.g. "admin"
}) {
  const { colors } = useApp();
  const online = contact.status === 'online';
  return (
    <Pressable onPress={onPress} disabled={!onPress} android_ripple={{ color: colors.divider }} style={[styles.row, { backgroundColor: colors.card }]}>
      <Avatar title={contactName(contact)} colorKey={contact.id} size={46} online={online} />
      <View style={styles.body}>
        <Text style={[styles.name, { color: colors.text }]}>{contactName(contact)}</Text>
        <Text style={{ fontSize: 14, color: online ? colors.accent : colors.subtext }}>{contact.status}</Text>
      </View>
      {note ? <Text style={{ color: colors.accent, fontSize: 14, marginRight: 6 }}>{note}</Text> : null}
      {right}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, height: 64 },
  body: { flex: 1, marginLeft: 16 },
  name: { fontSize: 16, fontWeight: '500', marginBottom: 2 },
});
