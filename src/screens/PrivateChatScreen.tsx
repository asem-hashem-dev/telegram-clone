import React from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import Avatar from '../components/Avatar';
import Composer from '../components/Composer';
import MessageList from '../components/MessageList';

// Screen 8: one-to-one conversation. Tapping the header opens the contact profile.
export default function PrivateChatScreen({ navigation, route }: ScreenProps<'PrivateChat'>) {
  const { colors, getChat, getContact, sendMessage } = useApp();
  const chat = getChat(route.params.chatId);
  if (!chat) return <View style={{ flex: 1, backgroundColor: colors.chatBg }} />;
  const contact = getContact(chat.contactId!)!;

  const openProfile = () => navigation.navigate('ContactProfile', { contactId: contact.id, chatId: chat.id });

  return (
    <View style={{ flex: 1, backgroundColor: colors.chatBg }}>
      <AppBar
        title={chat.title}
        subtitle={contact.status}
        onLeft={() => navigation.goBack()}
        avatar={<Avatar title={chat.title} colorKey={chat.id} size={40} />}
        onTitlePress={openProfile}
        right={[{ icon: 'call-outline' }, { icon: 'ellipsis-vertical', onPress: openProfile }]}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <MessageList chat={chat} onOpenImage={(messageId) => navigation.navigate('MediaViewer', { chatId: chat.id, messageId })} />
        <Composer onSend={(text) => sendMessage(chat.id, text)} />
      </KeyboardAvoidingView>
    </View>
  );
}
