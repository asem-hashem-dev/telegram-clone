import React from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import ProfileHeader from '../components/ProfileHeader';
import { Divider, Fab, Gap, ListRow, SectionTitle } from '../components/ui';
import { contactName } from '../data/sampleData';

// Screen 9: profile of the person from the conversation
export default function ContactProfileScreen({ navigation, route }: ScreenProps<'ContactProfile'>) {
  const { colors, getContact, getChat, toggleMute } = useApp();
  const contact = getContact(route.params.contactId)!;
  const chat = getChat(route.params.chatId)!;
  const photos = chat.messages.filter((m) => m.image).length;

  const backToChat = () => navigation.navigate('PrivateChat', { chatId: chat.id });

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <ProfileHeader title={contactName(contact)} subtitle={contact.status} colorKey={chat.id} onBack={() => navigation.goBack()} />
      <ScrollView>
        <SectionTitle title="Info" />
        <ListRow icon="call-outline" title={contact.phone} subtitle="Mobile" />
        <Divider inset={72} />
        <ListRow icon="at" title={`@${contact.username}`} subtitle="Username" />
        <Divider inset={72} />
        <ListRow icon="information-circle-outline" title={contact.bio} subtitle="Bio" />
        <Divider inset={72} />
        <ListRow
          icon="notifications-outline"
          title="Notifications"
          subtitle={chat.muted ? 'Off' : 'On'}
          switchValue={!chat.muted}
          onSwitch={() => toggleMute(chat.id)}
        />
        <Gap />
        <ListRow icon="chatbubble-outline" title="Send Message" color={colors.accent} onPress={backToChat} />
        <Divider inset={72} />
        <ListRow
          icon="images-outline"
          title="Shared Media"
          value={`${photos} ${photos === 1 ? 'photo' : 'photos'}`}
          onPress={() => navigation.navigate('SharedMedia', { chatId: chat.id })}
        />
        <Gap height={100} />
      </ScrollView>
      <Fab icon="chatbubble" onPress={backToChat} />
    </View>
  );
}
