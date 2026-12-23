import React from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import ProfileHeader from '../components/ProfileHeader';
import ContactRow from '../components/ContactRow';
import { Divider, Gap, ListRow, SectionTitle } from '../components/ui';
import { Contact } from '../data/sampleData';

// Screen 13: group photo, name, description, members and the admin
export default function GroupInfoScreen({ navigation, route }: ScreenProps<'GroupInfo'>) {
  const { colors, getChat, contacts, me, toggleMute } = useApp();
  const chat = getChat(route.params.chatId)!;

  // "me" shown as a contact in the member list
  const meAsContact: Contact = {
    id: 'me',
    firstName: me.name,
    lastName: '',
    username: me.username,
    phone: '',
    status: 'online',
    bio: me.bio,
  };
  const members = [meAsContact, ...contacts.filter((c) => chat.memberIds?.includes(c.id))];
  const photos = chat.messages.filter((m) => m.image).length;

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <ProfileHeader title={chat.title} subtitle={`${members.length} members`} colorKey={chat.id} onBack={() => navigation.goBack()} />
      <ScrollView>
        <SectionTitle title="Info" />
        <ListRow icon="information-circle-outline" title={chat.description || 'No description yet'} subtitle="Description" />
        <Divider inset={72} />
        <ListRow
          icon="notifications-outline"
          title="Notifications"
          subtitle={chat.muted ? 'Off' : 'On'}
          switchValue={!chat.muted}
          onSwitch={() => toggleMute(chat.id)}
        />
        <Divider inset={72} />
        <ListRow
          icon="images-outline"
          title="Shared Media"
          value={`${photos} ${photos === 1 ? 'photo' : 'photos'}`}
          onPress={() => navigation.navigate('SharedMedia', { chatId: chat.id })}
        />
        <Gap />
        <SectionTitle title={`${members.length} members`} />
        {members.map((m) => (
          <ContactRow
            key={m.id}
            contact={m}
            note={m.id === chat.adminId ? (m.id === 'me' ? 'owner' : 'admin') : undefined}
          />
        ))}
        <Gap height={40} />
      </ScrollView>
    </View>
  );
}
