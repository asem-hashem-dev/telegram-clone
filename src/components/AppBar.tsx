import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';

type IconName = keyof typeof Ionicons.glyphMap;

type Props = {
  title: string;
  subtitle?: string;
  leftIcon?: IconName; // 'arrow-back' or 'menu'
  onLeft?: () => void;
  avatar?: React.ReactNode; // small avatar next to the title in chats
  onTitlePress?: () => void; // open profile / group info / channel info
  right?: { icon: IconName; onPress?: () => void }[];
  flat?: boolean; // no shadow (when tabs are under the bar)
};

// The colored top bar of Telegram for Android.
export default function AppBar({ title, subtitle, leftIcon = 'arrow-back', onLeft, avatar, onTitlePress, right = [], flat }: Props) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const fg = colors.headerText;

  return (
    <View style={[styles.bar, { backgroundColor: colors.header, paddingTop: insets.top }, !flat && styles.shadow]}>
      <View style={styles.row}>
        {onLeft ? (
          <Pressable onPress={onLeft} hitSlop={10} style={styles.iconBtn} android_ripple={{ color: '#ffffff33', borderless: true }}>
            <Ionicons name={leftIcon} size={24} color={fg} />
          </Pressable>
        ) : (
          <View style={{ width: 12 }} />
        )}

        <Pressable style={styles.center} onPress={onTitlePress} disabled={!onTitlePress}>
          {avatar ? <View style={{ marginRight: 12 }}>{avatar}</View> : null}
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: fg }]} numberOfLines={1}>
              {title}
            </Text>
            {subtitle ? (
              <Text style={[styles.subtitle, { color: '#ffffffb3' }]} numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>
        </Pressable>

        {right.map((r) => (
          <Pressable key={r.icon} onPress={r.onPress} hitSlop={8} style={styles.iconBtn} android_ripple={{ color: '#ffffff33', borderless: true }}>
            <Ionicons name={r.icon} size={23} color={fg} />
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { zIndex: 2 },
  shadow: { elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 3, shadowOffset: { width: 0, height: 2 } },
  row: { height: 56, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4 },
  iconBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  center: { flex: 1, flexDirection: 'row', alignItems: 'center', marginLeft: 6 },
  title: { fontSize: 19, fontWeight: '600' },
  subtitle: { fontSize: 14, marginTop: 1 },
});
