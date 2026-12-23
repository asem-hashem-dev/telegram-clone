import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import Avatar from '../components/Avatar';
import ContactRow from '../components/ContactRow';
import { Fab, Gap, SectionTitle } from '../components/ui';

// Screen 15: name the group, see the members, then Create
export default function NewGroupDetailsScreen({ navigation, route }: ScreenProps<'NewGroupDetails'>) {
  const { colors, contacts, createGroup } = useApp();
  const [name, setName] = useState('');
  const members = contacts.filter((c) => route.params.memberIds.includes(c.id));

  function create() {
    const id = createGroup(name.trim(), route.params.memberIds);
    // chat list behind, the new group chat on top
    navigation.reset({ index: 1, routes: [{ name: 'ChatList' }, { name: 'GroupChat', params: { chatId: id } }] });
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <AppBar title="New Group" onLeft={() => navigation.goBack()} />
      <View style={[styles.top, { backgroundColor: colors.card }]}>
        {/* photo placeholder */}
        <Avatar title="" colorKey="new_group" size={64} icon="camera" />
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter group name"
          placeholderTextColor={colors.subtext}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => name.trim() && create()}
          style={[styles.input, { color: colors.text, borderBottomColor: colors.accent }]}
        />
      </View>
      <Gap />
      <FlatList
        data={members}
        keyExtractor={(c) => c.id}
        ListHeaderComponent={<SectionTitle title={`${members.length} ${members.length === 1 ? 'member' : 'members'}`} />}
        renderItem={({ item }) => <ContactRow contact={item} />}
        style={{ backgroundColor: colors.card }}
      />
      <Fab icon="checkmark" disabled={!name.trim()} onPress={create} />
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', padding: 18 },
  input: { flex: 1, marginLeft: 18, fontSize: 18, borderBottomWidth: 2, paddingVertical: 6 },
});
