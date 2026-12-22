import React from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import ProfileHeader from '../components/ProfileHeader';
import { Divider, Gap, ListRow, SectionTitle } from '../components/ui';

// Screen 17: channel image, name, description, link, subscribers, notifications
export default function ChannelInfoScreen({ navigation, route }: ScreenProps<'ChannelInfo'>) {
  const { colors, getChat, toggleMute } = useApp();
  const chat = getChat(route.params.chatId)!;
  const subs = `${chat.subscribers?.toLocaleString('en-US')} ${chat.subscribers === 1 ? 'subscriber' : 'subscribers'}`;

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <ProfileHeader title={chat.title} subtitle={subs} colorKey={chat.id} onBack={() => navigation.goBack()} />
      <ScrollView>
        <SectionTitle title="Info" />
        <ListRow icon="information-circle-outline" title={chat.description || 'No description'} subtitle="Description" />
        <Divider inset={72} />
        <ListRow icon="link-outline" title={`https://${chat.link}`} subtitle="Link" color={colors.accent} />
        <Divider inset={72} />
        <ListRow icon="people-outline" title={subs} subtitle="Subscribers" />
        <Divider inset={72} />
        <ListRow
          icon="notifications-outline"
          title="Notifications"
          subtitle={chat.muted ? 'Off' : 'On'}
          switchValue={!chat.muted}
          onSwitch={() => toggleMute(chat.id)}
        />
        <Gap />
        <ListRow
          icon="megaphone-outline"
          title="Back to channel"
          color={colors.accent}
          onPress={() => navigation.navigate('ChannelFeed', { chatId: chat.id })}
        />
      </ScrollView>
    </View>
  );
}
