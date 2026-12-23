import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MEDIA, Message } from '../data/sampleData';
import { Colors } from '../theme/colors';
import { clock, shortNumber } from '../utils/time';

// One reusable message bubble.
// Private chats, groups, channel posts and the Chat Appearance preview all use it.

type Props = {
  message: Message;
  outgoing: boolean; // my message -> right side, accent bubble
  colors: Colors;
  fontSize: number;
  senderName?: string; // only in groups, above the text
  senderColor?: string;
  wide?: boolean; // channel posts use more width
  onImagePress?: () => void;
};

export default function MessageBubble({ message, outgoing, colors, fontSize, senderName, senderColor, wide, onImagePress }: Props) {
  const bg = outgoing ? colors.outBubble : colors.inBubble;
  const metaColor = outgoing ? colors.outMeta : colors.inMeta;
  const body = message.text ?? message.caption;
  const hasImage = !!message.image;

  // time, views and read checks in the bottom corner
  const renderMeta = (metaColor: string) => (
    <View style={styles.meta}>
      {message.views !== undefined && (
        <>
          <Ionicons name="eye-outline" size={13} color={metaColor} />
          <Text style={[styles.metaText, { color: metaColor }]}> {shortNumber(message.views)}  </Text>
        </>
      )}
      <Text style={[styles.metaText, { color: metaColor }]}>{clock(message.time)}</Text>
      {outgoing && (
        <Ionicons
          name={message.read ? 'checkmark-done' : 'checkmark'}
          size={16}
          color={metaColor}
          style={{ marginLeft: 3 }}
        />
      )}
    </View>
  );

  return (
    <View style={[styles.row, { justifyContent: outgoing ? 'flex-end' : 'flex-start' }]}>
      <View
        style={[
          styles.bubble,
          { backgroundColor: bg, maxWidth: wide ? '92%' : '80%' },
          outgoing ? styles.tailRight : styles.tailLeft,
          hasImage && { padding: 0, overflow: 'hidden', width: wide ? '92%' : 250 },
        ]}
      >
        {senderName ? (
          <Text style={[styles.sender, { color: senderColor }, hasImage && styles.padded]}>{senderName}</Text>
        ) : null}

        {hasImage && (
          <Pressable onPress={onImagePress}>
            <Image source={MEDIA[message.image!]} style={styles.image} resizeMode="cover" />
            {!body && <View style={styles.metaOnImage}>{renderMeta('#ffffff')}</View>}
          </Pressable>
        )}

        {body ? (
          // text and time in one row that wraps: a short text keeps the time beside it,
          // a long text pushes the time to its own line. Works for Arabic and English.
          <View style={[styles.textRow, hasImage && styles.padded]}>
            <Text style={{ color: colors.text, fontSize, lineHeight: fontSize * 1.3, flexShrink: 1 }}>{body}</Text>
            <View style={styles.metaInline}>{renderMeta(metaColor)}</View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', paddingHorizontal: 8, marginVertical: 2 },
  bubble: {
    paddingHorizontal: 10,
    paddingTop: 6,
    paddingBottom: 6,
    borderRadius: 16,
    elevation: 1,
  },
  tailLeft: { borderBottomLeftRadius: 4 },
  tailRight: { borderBottomRightRadius: 4 },
  sender: { fontWeight: '600', fontSize: 14, marginBottom: 2 },
  image: { width: '100%', height: 190 },
  padded: { paddingHorizontal: 10, paddingTop: 6, paddingBottom: 6 },
  textRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end' },
  metaInline: { marginLeft: 'auto', paddingLeft: 10, marginBottom: 1 }, // always pushed to the right
  meta: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 12 },
  metaOnImage: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
});
