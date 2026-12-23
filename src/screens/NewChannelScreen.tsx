import React, { useState } from 'react';
import { KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import Avatar from '../components/Avatar';

// Screen 18: name + description. The name is shown in the feed,
// the description on the channel information screen.
export default function NewChannelScreen({ navigation }: ScreenProps<'NewChannel'>) {
  const { colors, createChannel } = useApp();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const ready = name.trim().length > 0;

  function create() {
    const id = createChannel(name.trim(), description.trim());
    navigation.reset({ index: 1, routes: [{ name: 'ChatList' }, { name: 'ChannelFeed', params: { chatId: id } }] });
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: colors.section }}>
      <AppBar title="New Channel" onLeft={() => navigation.goBack()} />
      <ScrollView keyboardShouldPersistTaps="handled">
        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <View style={styles.row}>
            <Avatar title="" colorKey="new_channel" size={64} icon="camera" />
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Channel name"
              placeholderTextColor={colors.subtext}
              autoFocus
              style={[styles.input, { color: colors.text, borderBottomColor: colors.accent }]}
            />
          </View>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Description"
            placeholderTextColor={colors.subtext}
            multiline
            style={[styles.input, styles.description, { color: colors.text, borderBottomColor: colors.divider }]}
          />
        </View>
        <Text style={[styles.help, { color: colors.subtext }]}>You can provide an optional description for your channel.</Text>
      </ScrollView>

      <Pressable
        onPress={create}
        disabled={!ready}
        style={[styles.button, { backgroundColor: ready ? colors.accent : colors.mutedBadge, marginBottom: insets.bottom + 20 }]}
      >
        <Text style={styles.buttonText}>Create Channel</Text>
      </Pressable>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 18 },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, marginLeft: 18, fontSize: 18, borderBottomWidth: 2, paddingVertical: 6 },
  description: { marginLeft: 0, marginTop: 22, fontSize: 16, flex: 0 },
  help: { fontSize: 14, paddingHorizontal: 20, paddingTop: 10 },
  button: { height: 50, borderRadius: 8, marginHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
