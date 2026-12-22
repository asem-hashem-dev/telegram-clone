import React, { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, Modal, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { ScreenProps, chatRoute } from '../navigation/types';
import AppBar from '../components/AppBar';
import ChatRow from '../components/ChatRow';
import Avatar from '../components/Avatar';
import { Fab } from '../components/ui';
import { Chat } from '../data/sampleData';

// Screen 4: list of conversations. Pinned chats first, then the newest.
export default function ChatListScreen({ navigation }: ScreenProps<'ChatList'>) {
  const { colors, chats, markRead } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const lastTime = (c: Chat) => c.messages[c.messages.length - 1]?.time ?? 0;
  const sorted = [...chats].sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    return lastTime(b) - lastTime(a);
  });

  function open(chat: Chat) {
    markRead(chat.id);
    navigation.navigate(chatRoute(chat.type), { chatId: chat.id });
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppBar
        title="TeleChat"
        leftIcon="menu"
        onLeft={() => setMenuOpen(true)}
        right={[{ icon: 'search', onPress: () => navigation.navigate('GlobalSearch') }]}
      />
      <FlatList data={sorted} keyExtractor={(c) => c.id} renderItem={({ item }) => <ChatRow chat={item} onPress={() => open(item)} />} />
      <Fab icon="pencil" onPress={() => navigation.navigate('NewMessage')} />

      <SideMenu
        visible={menuOpen}
        onClose={() => setMenuOpen(false)}
        onGo={(screen) => {
          setMenuOpen(false);
          navigation.navigate(screen);
        }}
      />
    </View>
  );
}

type MenuTarget = 'NewGroupMembers' | 'Contacts' | 'NewChannel' | 'Settings';

// the drawer that slides from the left (Telegram for Android)
function SideMenu({ visible, onClose, onGo }: { visible: boolean; onClose: () => void; onGo: (s: MenuTarget) => void }) {
  const { colors, me, myPhone, theme, setTheme } = useApp();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const menuWidth = Math.min(width * 0.82, 320);
  const slide = useRef(new Animated.Value(-menuWidth)).current;

  useEffect(() => {
    if (visible) {
      slide.setValue(-menuWidth);
      Animated.timing(slide, { toValue: 0, duration: 220, useNativeDriver: true }).start();
    }
  }, [visible]);

  const items: { icon: keyof typeof Ionicons.glyphMap; title: string; go: MenuTarget }[] = [
    { icon: 'people-outline', title: 'New Group', go: 'NewGroupMembers' },
    { icon: 'person-outline', title: 'Contacts', go: 'Contacts' },
    { icon: 'megaphone-outline', title: 'New Channel', go: 'NewChannel' },
    { icon: 'settings-outline', title: 'Settings', go: 'Settings' },
  ];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Pressable style={styles.shade} onPress={onClose} />
      <Animated.View style={[styles.menu, { width: menuWidth, backgroundColor: colors.bg, transform: [{ translateX: slide }] }]}>
        <View style={[styles.menuHeader, { backgroundColor: colors.header, paddingTop: insets.top + 18 }]}>
          <View style={styles.menuTop}>
            <Avatar title={me.name} colorKey="me" size={64} />
            <Pressable onPress={() => setTheme(theme === 'dark' ? 'light' : 'dark')} hitSlop={10}>
              <Ionicons name={theme === 'dark' ? 'sunny-outline' : 'moon-outline'} size={24} color="#fff" />
            </Pressable>
          </View>
          <Text style={styles.menuName}>{me.name}</Text>
          <Text style={styles.menuPhone}>{myPhone()}</Text>
        </View>
        {items.map((it) => (
          <Pressable key={it.title} onPress={() => onGo(it.go)} android_ripple={{ color: colors.divider }} style={styles.menuItem}>
            <Ionicons name={it.icon} size={24} color={colors.subtext} style={{ width: 52 }} />
            <Text style={{ fontSize: 16, color: colors.text }}>{it.title}</Text>
          </Pressable>
        ))}
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  shade: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.4)' },
  menu: { position: 'absolute', top: 0, bottom: 0, left: 0, elevation: 16 },
  menuHeader: { paddingHorizontal: 20, paddingBottom: 16 },
  menuTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  menuName: { color: '#fff', fontSize: 16, fontWeight: '600', marginTop: 16 },
  menuPhone: { color: '#ffffffb3', fontSize: 14, marginTop: 3 },
  menuItem: { flexDirection: 'row', alignItems: 'center', height: 52, paddingLeft: 20 },
});
