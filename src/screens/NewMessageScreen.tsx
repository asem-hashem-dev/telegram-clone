import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import ContactRow from '../components/ContactRow';
import { Gap, ListRow } from '../components/ui';

// Screen 7: opened from the pencil button in the chat list
export default function NewMessageScreen({ navigation }: ScreenProps<'NewMessage'>) {
  const { colors, contacts, privateChatFor } = useApp();
  const sorted = [...contacts].sort((a, b) => a.firstName.localeCompare(b.firstName));

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppBar title="New Message" onLeft={() => navigation.goBack()} right={[{ icon: 'search', onPress: () => navigation.navigate('GlobalSearch') }]} />
      <FlatList
        data={sorted}
        keyExtractor={(c) => c.id}
        ListHeaderComponent={
          <View>
            <ListRow icon="people-outline" title="New Group" color={colors.accent} onPress={() => navigation.navigate('NewGroupMembers')} />
            <ListRow icon="megaphone-outline" title="New Channel" color={colors.accent} onPress={() => navigation.navigate('NewChannel')} />
            <Gap height={8} />
            <Text style={[styles.sorted, { color: colors.subtext, backgroundColor: colors.section }]}>Sorted by name</Text>
          </View>
        }
        renderItem={({ item }) => (
          <ContactRow
            contact={item}
            onPress={() => navigation.replace('PrivateChat', { chatId: privateChatFor(item.id) })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  sorted: { fontSize: 14, paddingHorizontal: 20, paddingVertical: 8 },
});
