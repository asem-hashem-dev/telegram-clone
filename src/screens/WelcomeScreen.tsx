import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';

// the intro pages you can swipe through
const SLIDES: { icon: keyof typeof Ionicons.glyphMap; title: string; text: string }[] = [
  { icon: 'chatbubbles', title: 'TeleChat', text: 'Chat with friends, groups and channels.\nSimple, quick and private.' },
  { icon: 'flash', title: 'Quick', text: 'Messages show up the moment\nyou press send.' },
  { icon: 'people', title: 'Groups', text: 'Make a group for your class,\nyour team or your family.' },
  { icon: 'megaphone', title: 'Channels', text: 'Share news and photos\nwith all your followers.' },
  { icon: 'images', title: 'Media', text: 'Send photos, files and links,\nand find them later in one place.' },
  { icon: 'color-palette', title: 'Your Style', text: 'Pick day or night, your favourite\ncolor and the text size.' },
];

// Screen 1: swipeable introduction and Start Messaging
export default function WelcomeScreen({ navigation }: ScreenProps<'Welcome'>) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg, paddingTop: insets.top, paddingBottom: insets.bottom + 24 }]}>
      <FlatList
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(s) => s.title}
        onScroll={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        scrollEventThrottle={32}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.logo, { backgroundColor: colors.accent }]}>
              <Ionicons name={item.icon} size={66} color="#fff" />
            </View>
            <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
            <Text style={[styles.intro, { color: colors.subtext }]}>{item.text}</Text>
          </View>
        )}
      />

      {/* the blue dot follows the page */}
      <View style={styles.dots}>
        {SLIDES.map((s, i) => (
          <View key={s.title} style={[styles.dot, { backgroundColor: i === page ? colors.accent : colors.mutedBadge }]} />
        ))}
      </View>

      <Pressable
        style={[styles.button, { backgroundColor: colors.accent }]}
        android_ripple={{ color: '#ffffff44' }}
        onPress={() => navigation.navigate('PhoneNumber')}
      >
        <Text style={styles.buttonText}>Start Messaging</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  slide: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  logo: { width: 140, height: 140, borderRadius: 70, alignItems: 'center', justifyContent: 'center', marginBottom: 32 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 14 },
  intro: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', marginBottom: 60 },
  dot: { width: 7, height: 7, borderRadius: 4, marginHorizontal: 4 },
  button: { height: 50, borderRadius: 8, marginHorizontal: 24, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
