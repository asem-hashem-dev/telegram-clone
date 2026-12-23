import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CHATS, CONTACTS, COUNTRIES, Chat, Contact, ME, contactName } from '../data/sampleData';
import { ACCENTS, Colors, ThemeName, getColors } from '../theme/colors';

// One place that keeps the local data of the app.
// Every screen reads chats, contacts and settings from here,
// so the same contact / group / channel is shown on all related screens.

const STORAGE_KEY = 'telechat-state';

type AppState = {
  me: typeof ME;
  loggedIn: boolean;
  logIn: () => void;
  logOut: () => void;
  phone: { countryIndex: number; number: string };
  contacts: Contact[];
  chats: Chat[];
  theme: ThemeName;
  accentIndex: number;
  textSize: number;
  colors: Colors;

  setPhone: (countryIndex: number, number: string) => void;
  myPhone: () => string;
  getContact: (id: string) => Contact | undefined;
  getChat: (id: string) => Chat | undefined;
  senderName: (senderId: string) => string;
  privateChatFor: (contactId: string) => string;
  sendMessage: (chatId: string, text: string) => void;
  markRead: (chatId: string) => void;
  toggleMute: (chatId: string) => void;
  toggleReaction: (chatId: string, messageId: string, emoji: string) => void;
  createGroup: (title: string, memberIds: string[]) => string;
  createChannel: (title: string, description: string) => string;
  setTheme: (t: ThemeName) => void;
  setAccentIndex: (i: number) => void;
  setTextSize: (n: number) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [phone, setPhoneState] = useState({ countryIndex: 0, number: '' });
  const [contacts] = useState<Contact[]>(CONTACTS);
  const [chats, setChats] = useState<Chat[]>(CHATS);
  const [theme, setTheme] = useState<ThemeName>('light');
  const [accentIndex, setAccentIndex] = useState(0);
  const [textSize, setTextSize] = useState(16);
  const [loggedIn, setLoggedIn] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // load what was saved on the phone last time
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((saved) => {
        if (!saved) return;
        const s = JSON.parse(saved);
        setLoggedIn(!!s.loggedIn);
        if (s.phone) setPhoneState(s.phone);
        if (s.chats) setChats(s.chats);
        if (s.theme) setTheme(s.theme);
        if (typeof s.accentIndex === 'number') setAccentIndex(s.accentIndex);
        if (typeof s.textSize === 'number') setTextSize(s.textSize);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  // save again whenever something changes, so closing the app keeps everything
  useEffect(() => {
    if (!loaded) return;
    const data = { loggedIn, phone, chats, theme, accentIndex, textSize };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
  }, [loaded, loggedIn, phone, chats, theme, accentIndex, textSize]);

  const colors = useMemo(() => getColors(theme, ACCENTS[accentIndex]), [theme, accentIndex]);

  // helper: change one chat and keep the others
  function updateChat(chatId: string, change: (c: Chat) => Chat) {
    setChats((old) => old.map((c) => (c.id === chatId ? change(c) : c)));
  }

  const value: AppState = {
    me: ME,
    loggedIn,
    logIn: () => setLoggedIn(true),
    // log out: forget the login and start again with the sample data
    logOut: () => {
      setLoggedIn(false);
      setPhoneState({ countryIndex: 0, number: '' });
      setChats(CHATS);
    },
    phone,
    contacts,
    chats,
    theme,
    accentIndex,
    textSize,
    colors,

    setPhone: (countryIndex, number) => setPhoneState({ countryIndex, number }),
    myPhone: () => `${COUNTRIES[phone.countryIndex].code} ${phone.number || COUNTRIES[phone.countryIndex].sample}`,
    getContact: (id) => contacts.find((c) => c.id === id),
    getChat: (id) => chats.find((c) => c.id === id),

    senderName: (senderId) => {
      if (senderId === 'me') return ME.name;
      const c = contacts.find((x) => x.id === senderId);
      if (c) return contactName(c);
      return chats.find((x) => x.id === senderId)?.title ?? '';
    },

    // open the existing private chat, or make a new empty one
    privateChatFor: (contactId) => {
      const found = chats.find((c) => c.type === 'private' && c.contactId === contactId);
      if (found) return found.id;
      const contact = contacts.find((c) => c.id === contactId)!;
      const id = `chat_${contactId}`;
      setChats((old) => [
        ...old,
        { id, type: 'private', title: contactName(contact), contactId, messages: [] },
      ]);
      return id;
    },

    sendMessage: (chatId, text) => {
      const msg = { id: `m${Date.now()}`, senderId: 'me', text, time: Date.now(), read: false };
      updateChat(chatId, (c) => ({ ...c, messages: [...c.messages, msg] }));
      // pretend the other person read it after a moment
      setTimeout(() => {
        updateChat(chatId, (c) => ({
          ...c,
          messages: c.messages.map((m) => (m.id === msg.id ? { ...m, read: true } : m)),
        }));
      }, 1500);
    },

    markRead: (chatId) => updateChat(chatId, (c) => ({ ...c, unread: 0 })),
    toggleMute: (chatId) => updateChat(chatId, (c) => ({ ...c, muted: !c.muted })),

    toggleReaction: (chatId, messageId, emoji) =>
      updateChat(chatId, (c) => ({
        ...c,
        messages: c.messages.map((m) => {
          if (m.id !== messageId) return m;
          const reactions = (m.reactions ?? []).map((r) =>
            r.emoji === emoji ? { ...r, mine: !r.mine, count: r.count + (r.mine ? -1 : 1) } : r
          );
          return { ...m, reactions };
        }),
      })),

    createGroup: (title, memberIds) => {
      const id = `g${Date.now()}`;
      const group: Chat = {
        id,
        type: 'group',
        title,
        memberIds,
        adminId: 'me',
        description: '',
        messages: [{ id: `${id}_s`, senderId: 'me', text: `You created the group «${title}»`, time: Date.now(), service: true }],
      };
      setChats((old) => [group, ...old]);
      return id;
    },

    createChannel: (title, description) => {
      const id = `ch${Date.now()}`;
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'my_channel';
      const channel: Chat = {
        id,
        type: 'channel',
        title,
        description,
        link: `telechat.app/${slug}`,
        subscribers: 1,
        adminId: 'me', // I created it, so I can post
        messages: [{ id: `${id}_s`, senderId: id, text: 'Channel created', time: Date.now(), service: true }],
      };
      setChats((old) => [channel, ...old]);
      return id;
    },

    setTheme,
    setAccentIndex,
    setTextSize,
  };

  // wait until the saved data is read, so the right first screen opens
  if (!loaded) return null;
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
