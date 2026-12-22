import React, { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import { MEDIA } from '../data/sampleData';
import { listTime } from '../utils/time';

const TABS = ['Media', 'Files', 'Links'] as const;
type Tab = (typeof TABS)[number];

// Screen 10: photos, files and links of one conversation
export default function SharedMediaScreen({ navigation, route }: ScreenProps<'SharedMedia'>) {
  const { colors, getChat } = useApp();
  const chat = getChat(route.params.chatId)!;
  const [tab, setTab] = useState<Tab>('Media');
  const { width } = useWindowDimensions();
  const size = (width - 4) / 3;

  const photos = chat.messages.filter((m) => m.image).reverse(); // newest first
  const files = chat.files ?? [];
  const links = chat.links ?? [];

  const empty = (text: string) => (
    <View style={styles.empty}>
      <Ionicons name="folder-open-outline" size={56} color={colors.mutedBadge} />
      <Text style={{ color: colors.subtext, marginTop: 10 }}>{text}</Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppBar title={chat.title} subtitle="Shared media" onLeft={() => navigation.goBack()} flat />

      {/* tabs */}
      <View style={[styles.tabs, { backgroundColor: colors.header }]}>
        {TABS.map((t) => (
          <Pressable key={t} style={styles.tab} onPress={() => setTab(t)}>
            <Text style={[styles.tabText, { color: tab === t ? '#fff' : '#ffffffaa' }]}>{t}</Text>
            {tab === t && <View style={styles.underline} />}
          </Pressable>
        ))}
      </View>

      {tab === 'Media' && (
        <FlatList
          key="media"
          data={photos}
          numColumns={3}
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ padding: 1 }}
          renderItem={({ item }) => (
            <Pressable onPress={() => navigation.navigate('MediaViewer', { chatId: chat.id, messageId: item.id })}>
              <Image source={MEDIA[item.image!]} style={{ width: size, height: size, margin: 0.66 }} />
            </Pressable>
          )}
          ListEmptyComponent={empty('No photos yet')}
        />
      )}

      {tab === 'Files' && (
        <FlatList
          key="files"
          data={files}
          keyExtractor={(f) => f.id}
          renderItem={({ item }) => {
            const ext = item.name.split('.').pop()!.toUpperCase();
            const fileColor = ext === 'PDF' ? '#e53935' : ext === 'DOCX' ? '#3f8fcf' : ext === 'XLSX' ? '#3aa43a' : '#f08a37';
            return (
              <View style={[styles.fileRow, { borderBottomColor: colors.divider }]}>
                <View style={[styles.fileIcon, { backgroundColor: fileColor }]}>
                  <Text style={styles.fileExt}>{ext}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontSize: 16 }}>{item.name}</Text>
                  <Text style={{ color: colors.subtext, fontSize: 13, marginTop: 3 }}>
                    {item.size} · {listTime(item.time)}
                  </Text>
                </View>
              </View>
            );
          }}
          ListEmptyComponent={empty('No files yet')}
        />
      )}

      {tab === 'Links' && (
        <FlatList
          key="links"
          data={links}
          keyExtractor={(l) => l.id}
          renderItem={({ item }) => (
            <View style={[styles.fileRow, { borderBottomColor: colors.divider }]}>
              <View style={[styles.fileIcon, { backgroundColor: colors.accent }]}>
                <Text style={[styles.fileExt, { fontSize: 22 }]}>{item.title[0]}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>{item.title}</Text>
                <Text style={{ color: colors.subtext, fontSize: 14, marginTop: 2 }} numberOfLines={2}>
                  {item.description}
                </Text>
                <Text style={{ color: colors.accent, fontSize: 14, marginTop: 2 }}>{item.url}</Text>
              </View>
            </View>
          )}
          ListEmptyComponent={empty('No links yet')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: { flexDirection: 'row', elevation: 4 },
  tab: { flex: 1, alignItems: 'center', paddingTop: 12 },
  tabText: { fontSize: 15, fontWeight: '600', paddingBottom: 12 },
  underline: { position: 'absolute', bottom: 0, height: 3, width: '60%', backgroundColor: '#fff', borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  empty: { alignItems: 'center', marginTop: 120 },
  fileRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  fileIcon: { width: 50, height: 50, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  fileExt: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
