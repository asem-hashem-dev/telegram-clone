import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AVATAR_COLORS, colorIndex } from '../theme/colors';

type Props = {
  title: string; // name of the person, group or channel
  colorKey: string; // id, so the same chat always gets the same color
  size?: number;
  image?: any;
  icon?: keyof typeof Ionicons.glyphMap; // e.g. camera for "add photo"
  online?: boolean;
};

// Telegram shows the first letters of the name when there is no photo
export function initials(title: string) {
  const parts = title.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const second = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + second).toUpperCase();
}

export default function Avatar({ title, colorKey, size = 50, image, icon, online }: Props) {
  const bg = AVATAR_COLORS[colorIndex(colorKey)];
  return (
    <View style={{ width: size, height: size }}>
      {image ? (
        <Image source={image} style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: bg }]}>
          {icon ? (
            <Ionicons name={icon} size={size * 0.45} color="#fff" />
          ) : (
            <Text style={[styles.text, { fontSize: size * 0.38 }]}>{initials(title)}</Text>
          )}
        </View>
      )}
      {online && (
        <View style={[styles.online, { width: size * 0.28, height: size * 0.28, borderRadius: size * 0.14 }]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  text: { color: '#fff', fontWeight: '600' },
  online: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#4fce5d',
    borderWidth: 2,
    borderColor: '#fff',
  },
});
