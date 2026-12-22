import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// All screens and the data each one needs.
export type RootStackParamList = {
  Welcome: undefined; // 1
  PhoneNumber: undefined; // 2
  VerificationCode: undefined; // 3
  ChatList: undefined; // 4
  GlobalSearch: undefined; // 5
  Contacts: undefined; // 6
  NewMessage: undefined; // 7
  PrivateChat: { chatId: string }; // 8
  ContactProfile: { contactId: string; chatId: string }; // 9
  SharedMedia: { chatId: string }; // 10
  MediaViewer: { chatId: string; messageId: string }; // 11
  GroupChat: { chatId: string }; // 12
  GroupInfo: { chatId: string }; // 13
  NewGroupMembers: undefined; // 14
  NewGroupDetails: { memberIds: string[] }; // 15
  ChannelFeed: { chatId: string }; // 16
  ChannelInfo: { chatId: string }; // 17
  NewChannel: undefined; // 18
  Settings: undefined; // 19
  ChatAppearance: undefined; // 20
};

export type ScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

// which screen opens a chat of each type
export function chatRoute(type: 'private' | 'group' | 'channel') {
  if (type === 'group') return 'GroupChat' as const;
  if (type === 'channel') return 'ChannelFeed' as const;
  return 'PrivateChat' as const;
}
