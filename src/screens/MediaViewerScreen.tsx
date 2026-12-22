import React, { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import { MEDIA } from '../data/sampleData';
import { fullDate } from '../utils/time';

// Screen 11: one photo at full size. Swipe left/right for the other photos of the chat.
export default function MediaViewerScreen({ navigation, route }: ScreenProps<'MediaViewer'>) {
  const { getChat, senderName } = useApp();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const chat = getChat(route.params.chatId)!;

  const photos = chat.messages.filter((m) => m.image);
  const start = Math.max(0, photos.findIndex((m) => m.id === route.params.messageId));
  const [index, setIndex] = useState(start);
  const current = photos[index];

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <FlatList
        data={photos}
        horizontal
        pagingEnabled
        initialScrollIndex={start}
        getItemLayout={(_, i) => ({ length: width, offset: width * i, index: i })}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(m) => m.id}
        onMomentumScrollEnd={(e) => setIndex(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, height, justifyContent: 'center' }}>
            <Image source={MEDIA[item.image!]} style={{ width, height: width * 0.75 }} resizeMode="contain" />
          </View>
        )}
      />

      {/* top: back, sender and date */}
      <View style={[styles.top, { paddingTop: insets.top }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.back} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Text style={styles.sender}>{current.senderId === 'me' ? 'You' : senderName(current.senderId)}</Text>
          <Text style={styles.date}>{fullDate(current.time)}</Text>
        </View>
        <Text style={styles.counter}>
          {index + 1} of {photos.length}
        </Text>
        {/* back to the gallery of this chat */}
        <Pressable onPress={() => navigation.navigate('SharedMedia', { chatId: chat.id })} style={styles.back} hitSlop={8}>
          <Ionicons name="grid-outline" size={22} color="#fff" />
        </Pressable>
      </View>

      {/* bottom: caption */}
      {current.caption ? (
        <View style={[styles.bottom, { paddingBottom: insets.bottom + 16 }]}>
          <Text style={styles.caption}>{current.caption}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000' },
  top: { position: 'absolute', left: 0, right: 0, top: 0, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.45)', paddingBottom: 6 },
  back: { width: 52, height: 52, alignItems: 'center', justifyContent: 'center' },
  sender: { color: '#fff', fontSize: 17, fontWeight: '600' },
  date: { color: '#ffffffaa', fontSize: 13, marginTop: 2 },
  counter: { color: '#fff', fontSize: 15, marginRight: 2 },
  bottom: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.45)', paddingHorizontal: 18, paddingTop: 14 },
  caption: { color: '#fff', fontSize: 16 },
});
