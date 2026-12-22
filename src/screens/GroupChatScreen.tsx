import React from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import Avatar from '../components/Avatar';
import Composer from '../components/Composer';
import MessageList from '../components/MessageList';

// Screen 12: conversation with several people. Tapping the header opens group info.
export default function GroupChatScreen({ navigation, route }: ScreenProps<'GroupChat'>) {
  const { colors, getChat, contacts, sendMessage } = useApp();
  const chat = getChat(route.params.chatId);
  if (!chat) return <View style={{ flex: 1, backgroundColor: colors.chatBg }} />;

  const members = (chat.memberIds?.length ?? 0) + 1; // + me
  const online = contacts.filter((c) => chat.memberIds?.includes(c.id) && c.status === 'online').length;
  const openInfo = () => navigation.navigate('GroupInfo', { chatId: chat.id });

  return (
    <View style={{ flex: 1, backgroundColor: colors.chatBg }}>
      <AppBar
        title={chat.title}
        subtitle={`${members} members${online ? `, ${online} online` : ''}`}
        onLeft={() => navigation.goBack()}
        avatar={<Avatar title={chat.title} colorKey={chat.id} size={40} />}
        onTitlePress={openInfo}
        right={[{ icon: 'ellipsis-vertical', onPress: openInfo }]}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <MessageList chat={chat} onOpenImage={(messageId) => navigation.navigate('MediaViewer', { chatId: chat.id, messageId })} />
        <Composer onSend={(text) => sendMessage(chat.id, text)} />
      </KeyboardAvoidingView>
    </View>
  );
}
