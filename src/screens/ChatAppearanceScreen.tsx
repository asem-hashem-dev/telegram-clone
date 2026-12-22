import React, { useRef } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import MessageBubble from '../components/MessageBubble';
import { Gap, SectionTitle } from '../components/ui';
import { ACCENTS, ThemeName, getColors } from '../theme/colors';
import { Message } from '../data/sampleData';

const MIN = 12;
const MAX = 24;

// fixed messages for the preview
const now = Date.now();
const PREVIEW: Message[] = [
  { id: 'p1', senderId: 'c1', text: 'Good morning! 👋', time: now - 120000 },
  { id: 'p2', senderId: 'c1', text: 'Do you know what time it is?', time: now - 60000 },
  { id: 'p3', senderId: 'me', text: "It's morning in Tokyo 😎", time: now, read: true },
];

// Screen 20: theme, accent color and text size. The preview changes right away.
export default function ChatAppearanceScreen({ navigation }: ScreenProps<'ChatAppearance'>) {
  const { colors, theme, setTheme, accentIndex, setAccentIndex, textSize, setTextSize } = useApp();

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <AppBar title="Chat Appearance" onLeft={() => navigation.goBack()} />
      <ScrollView>
        {/* live preview using the same bubble component as the real chats */}
        <SectionTitle title="Preview" />
        <View style={[styles.preview, { backgroundColor: colors.chatBg }]}>
          <MessageBubble message={PREVIEW[0]} outgoing={false} colors={colors} fontSize={textSize} />
          <MessageBubble message={PREVIEW[1]} outgoing={false} colors={colors} fontSize={textSize} />
          <MessageBubble message={PREVIEW[2]} outgoing colors={colors} fontSize={textSize} />
        </View>

        <Gap />
        <SectionTitle title="Text Size" />
        <View style={[styles.sizeRow, { backgroundColor: colors.card }]}>
          <Text style={{ color: colors.subtext, fontSize: 13 }}>A</Text>
          <SizeSlider value={textSize} onChange={setTextSize} />
          <Text style={{ color: colors.subtext, fontSize: 21 }}>A</Text>
          <Text style={[styles.sizeValue, { color: colors.accent }]}>{textSize}</Text>
        </View>

        <Gap />
        <SectionTitle title="Color Theme" />
        <View style={[styles.themes, { backgroundColor: colors.card }]}>
          {(['light', 'dark'] as ThemeName[]).map((t) => {
            const c = getColors(t, ACCENTS[accentIndex]);
            const selected = theme === t;
            return (
              <Pressable key={t} onPress={() => setTheme(t)} style={styles.themeItem}>
                <View style={[styles.themeCard, { backgroundColor: c.chatBg, borderColor: selected ? colors.accent : colors.divider }]}>
                  <View style={[styles.miniBubble, { backgroundColor: c.inBubble, alignSelf: 'flex-start' }]} />
                  <View style={[styles.miniBubble, { backgroundColor: c.outBubble, alignSelf: 'flex-end', width: 54 }]} />
                  <View style={[styles.miniBubble, { backgroundColor: c.inBubble, alignSelf: 'flex-start', width: 40 }]} />
                </View>
                <View style={styles.themeLabel}>
                  {selected && <Ionicons name="checkmark-circle" size={18} color={colors.accent} style={{ marginRight: 4 }} />}
                  <Text style={{ color: colors.text, fontSize: 15 }}>{t === 'light' ? 'Day' : 'Night'}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <Gap />
        <SectionTitle title="Accent Color" />
        <View style={[styles.accents, { backgroundColor: colors.card }]}>
          {ACCENTS.map((a, i) => (
            <Pressable key={a.name} onPress={() => setAccentIndex(i)} style={styles.accentItem}>
              <View style={[styles.accentRing, { borderColor: i === accentIndex ? a.color : 'transparent' }]}>
                <View style={[styles.accentDot, { backgroundColor: a.color }]}>
                  {i === accentIndex && <Ionicons name="checkmark" size={20} color="#fff" />}
                </View>
              </View>
              <Text style={{ color: colors.subtext, fontSize: 12, marginTop: 4 }}>{a.name}</Text>
            </Pressable>
          ))}
        </View>
        <Gap height={40} />
      </ScrollView>
    </View>
  );
}

// simple slider made with touch responders (no extra library)
function SizeSlider({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const { colors } = useApp();
  const width = useRef(1);

  // locationX is measured from the left edge of the slider
  function moveTo(x: number) {
    const ratio = Math.min(1, Math.max(0, x / width.current));
    const next = Math.round(MIN + ratio * (MAX - MIN));
    if (next !== value) onChange(next);
  }

  const percent = ((value - MIN) / (MAX - MIN)) * 100;

  return (
    <View
      onLayout={(e) => (width.current = e.nativeEvent.layout.width)}
      style={styles.slider}
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={(e) => moveTo(e.nativeEvent.locationX)}
      onResponderMove={(e) => moveTo(e.nativeEvent.locationX)}
    >
      <View pointerEvents="none" style={[styles.trackLine, { backgroundColor: colors.mutedBadge }]} />
      <View pointerEvents="none" style={[styles.trackLine, { backgroundColor: colors.accent, width: `${percent}%` }]} />
      <View pointerEvents="none" style={[styles.thumb, { backgroundColor: colors.accent, left: `${percent}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  preview: { paddingVertical: 14 },
  sizeRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12 },
  sizeValue: { width: 30, textAlign: 'right', fontSize: 15, fontWeight: '600' },
  slider: { flex: 1, height: 40, justifyContent: 'center', marginHorizontal: 14 },
  trackLine: { position: 'absolute', left: 0, right: 0, height: 3, borderRadius: 2 },
  thumb: { position: 'absolute', width: 20, height: 20, borderRadius: 10, marginLeft: -10, elevation: 2 },
  themes: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 14 },
  themeItem: { alignItems: 'center' },
  themeCard: { width: 120, height: 90, borderRadius: 10, borderWidth: 2.5, padding: 10, justifyContent: 'space-around' },
  miniBubble: { height: 14, width: 64, borderRadius: 7 },
  themeLabel: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  accents: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 14, paddingHorizontal: 6 },
  accentItem: { alignItems: 'center' },
  accentRing: { width: 46, height: 46, borderRadius: 23, borderWidth: 2.5, alignItems: 'center', justifyContent: 'center' },
  accentDot: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
