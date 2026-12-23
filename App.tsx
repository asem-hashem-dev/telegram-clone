import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { I18nManager } from 'react-native';
import { AppProvider, useApp } from './src/store/AppContext';
import { RootStackParamList } from './src/navigation/types';

import WelcomeScreen from './src/screens/WelcomeScreen';
import PhoneNumberScreen from './src/screens/PhoneNumberScreen';
import VerificationCodeScreen from './src/screens/VerificationCodeScreen';
import ChatListScreen from './src/screens/ChatListScreen';
import GlobalSearchScreen from './src/screens/GlobalSearchScreen';
import ContactsScreen from './src/screens/ContactsScreen';
import NewMessageScreen from './src/screens/NewMessageScreen';
import PrivateChatScreen from './src/screens/PrivateChatScreen';
import ContactProfileScreen from './src/screens/ContactProfileScreen';
import SharedMediaScreen from './src/screens/SharedMediaScreen';
import MediaViewerScreen from './src/screens/MediaViewerScreen';
import GroupChatScreen from './src/screens/GroupChatScreen';
import GroupInfoScreen from './src/screens/GroupInfoScreen';
import NewGroupMembersScreen from './src/screens/NewGroupMembersScreen';
import NewGroupDetailsScreen from './src/screens/NewGroupDetailsScreen';
import ChannelFeedScreen from './src/screens/ChannelFeedScreen';
import ChannelInfoScreen from './src/screens/ChannelInfoScreen';
import NewChannelScreen from './src/screens/NewChannelScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ChatAppearanceScreen from './src/screens/ChatAppearanceScreen';

// the app is designed left-to-right, so keep it LTR even on phones set to Arabic
I18nManager.allowRTL(false);
I18nManager.forceRTL(false);

const Stack = createNativeStackNavigator<RootStackParamList>();

function Navigator() {
  const { colors, loggedIn } = useApp();
  const navTheme = colors.dark ? DarkTheme : DefaultTheme;

  return (
    <NavigationContainer theme={{ ...navTheme, colors: { ...navTheme.colors, background: colors.bg } }}>
      <StatusBar style="light" />
      {/* we draw our own top bars, so the default header is hidden */}
      <Stack.Navigator initialRouteName={loggedIn ? 'ChatList' : 'Welcome'} screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="PhoneNumber" component={PhoneNumberScreen} />
        <Stack.Screen name="VerificationCode" component={VerificationCodeScreen} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="GlobalSearch" component={GlobalSearchScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="Contacts" component={ContactsScreen} />
        <Stack.Screen name="NewMessage" component={NewMessageScreen} />
        <Stack.Screen name="PrivateChat" component={PrivateChatScreen} />
        <Stack.Screen name="ContactProfile" component={ContactProfileScreen} />
        <Stack.Screen name="SharedMedia" component={SharedMediaScreen} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{ animation: 'fade' }} />
        <Stack.Screen name="GroupChat" component={GroupChatScreen} />
        <Stack.Screen name="GroupInfo" component={GroupInfoScreen} />
        <Stack.Screen name="NewGroupMembers" component={NewGroupMembersScreen} />
        <Stack.Screen name="NewGroupDetails" component={NewGroupDetailsScreen} />
        <Stack.Screen name="ChannelFeed" component={ChannelFeedScreen} />
        <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
        <Stack.Screen name="NewChannel" component={NewChannelScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="ChatAppearance" component={ChatAppearanceScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Navigator />
      </AppProvider>
    </SafeAreaProvider>
  );
}
