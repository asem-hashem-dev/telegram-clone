import React from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import ContactRow from '../components/ContactRow';
import { Contact } from '../data/sampleData';

// Screen 6: contacts sorted A-Z with a letter above each group
export default function ContactsScreen({ navigation }: ScreenProps<'Contacts'>) {
  const { colors, contacts, privateChatFor } = useApp();

  const sorted = [...contacts].sort((a, b) => a.firstName.localeCompare(b.firstName));
  const sections: { title: string; data: Contact[] }[] = [];
  sorted.forEach((c) => {
    const letter = c.firstName[0].toUpperCase();
    const last = sections[sections.length - 1];
    if (last && last.title === letter) last.data.push(c);
    else sections.push({ title: letter, data: [c] });
  });

  function openChat(contactId: string) {
    const chatId = privateChatFor(contactId);
    navigation.navigate('PrivateChat', { chatId });
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppBar title="Contacts" subtitle={`${contacts.length} contacts`} onLeft={() => navigation.goBack()} right={[{ icon: 'search', onPress: () => navigation.navigate('GlobalSearch') }]} />
      <SectionList
        sections={sections}
        keyExtractor={(c) => c.id}
        renderSectionHeader={({ section }) => <Text style={[styles.letter, { color: colors.accent }]}>{section.title}</Text>}
        renderItem={({ item }) => <ContactRow contact={item} onPress={() => openChat(item.id)} />}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  letter: { fontSize: 15, fontWeight: '700', paddingHorizontal: 20, paddingTop: 10, paddingBottom: 2 },
});
