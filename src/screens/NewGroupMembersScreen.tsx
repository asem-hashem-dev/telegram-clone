import React, { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import ContactRow from '../components/ContactRow';
import { CheckCircle, Fab } from '../components/ui';
import { contactName } from '../data/sampleData';

// Screen 14: pick the members of the new group
export default function NewGroupMembersScreen({ navigation }: ScreenProps<'NewGroupMembers'>) {
  const { colors, contacts } = useApp();
  const [selected, setSelected] = useState<string[]>([]);
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const list = [...contacts]
    .sort((a, b) => a.firstName.localeCompare(b.firstName))
    .filter((c) => contactName(c).toLowerCase().includes(q));

  function toggle(id: string) {
    setSelected((old) => (old.includes(id) ? old.filter((x) => x !== id) : [...old, id]));
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppBar
        title="New Group"
        subtitle={selected.length ? `${selected.length} of ${contacts.length} selected` : 'up to 200000 members'}
        onLeft={() => navigation.goBack()}
      />

      {/* selected people as chips + search box */}
      <View style={[styles.searchArea, { borderBottomColor: colors.divider }]}>
        {selected.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 6 }}>
            {selected.map((id) => {
              const c = contacts.find((x) => x.id === id)!;
              return (
                <Pressable key={id} onPress={() => toggle(id)} style={[styles.chip, { backgroundColor: colors.accent + '22' }]}>
                  <Text style={{ color: colors.accent, fontSize: 14 }}>{c.firstName}</Text>
                  <Ionicons name="close" size={15} color={colors.accent} style={{ marginLeft: 4 }} />
                </Pressable>
              );
            })}
          </ScrollView>
        )}
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Who would you like to add?"
          placeholderTextColor={colors.subtext}
          style={[styles.search, { color: colors.text }]}
        />
      </View>

      <FlatList
        data={list}
        keyExtractor={(c) => c.id}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <ContactRow contact={item} onPress={() => toggle(item.id)} right={<CheckCircle checked={selected.includes(item.id)} />} />
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Next works only when at least one contact is selected */}
      <Fab icon="arrow-forward" disabled={selected.length === 0} onPress={() => navigation.navigate('NewGroupDetails', { memberIds: selected })} />
    </View>
  );
}

const styles = StyleSheet.create({
  searchArea: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 4, borderBottomWidth: StyleSheet.hairlineWidth },
  chip: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, paddingHorizontal: 12, paddingVertical: 5, marginRight: 6 },
  search: { fontSize: 16, height: 44 },
});
