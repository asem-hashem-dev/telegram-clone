import React, { useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';

type IconName = keyof typeof Ionicons.glyphMap;

// A row used in settings and info screens: icon, title, value, optional switch.
export function ListRow({
  icon,
  title,
  subtitle,
  value,
  onPress,
  switchValue,
  onSwitch,
  color,
}: {
  icon?: IconName;
  title: string;
  subtitle?: string;
  value?: string;
  onPress?: () => void;
  switchValue?: boolean;
  onSwitch?: (v: boolean) => void;
  color?: string;
}) {
  const { colors } = useApp();
  return (
    <Pressable onPress={onPress} disabled={!onPress && !onSwitch} android_ripple={{ color: colors.divider }} style={[styles.row, { backgroundColor: colors.card }]}>
      {icon ? <Ionicons name={icon} size={24} color={color ?? colors.subtext} style={styles.rowIcon} /> : <View style={{ width: 20 }} />}
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: color ?? colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[styles.rowSub, { color: colors.subtext }]}>{subtitle}</Text> : null}
      </View>
      {value ? <Text style={{ color: colors.accent, fontSize: 15, marginRight: 4 }}>{value}</Text> : null}
      {onSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitch}
          trackColor={{ true: colors.accent + '88', false: colors.mutedBadge }}
          thumbColor={switchValue ? colors.accent : '#f4f4f4'}
        />
      ) : null}
    </Pressable>
  );
}

// blue title above a group of rows ("Account", "Settings", ...)
export function SectionTitle({ title }: { title: string }) {
  const { colors } = useApp();
  return <Text style={[styles.section, { color: colors.accent, backgroundColor: colors.card }]}>{title}</Text>;
}

// grey space between sections
export function Gap({ height = 10 }: { height?: number }) {
  const { colors } = useApp();
  return <View style={{ height, backgroundColor: colors.section }} />;
}

// "Today", "Yesterday", "December 20" between messages
export function DateChip({ title }: { title: string }) {
  return (
    <View style={styles.dateWrap}>
      <Text style={styles.date}>{title}</Text>
    </View>
  );
}

// round floating button (compose, next, create)
export function Fab({ icon, onPress, disabled }: { icon: IconName; onPress: () => void; disabled?: boolean }) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  // move the button up above the keyboard while it is open
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', (e) => setKeyboardHeight(e.endCoordinates.height));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  // the color sits on the outer circle; the press effect stays inside it
  return (
    <View style={[styles.fab, { backgroundColor: disabled ? colors.mutedBadge : colors.accent, bottom: keyboardHeight ? keyboardHeight + insets.bottom + 16 : 20 + insets.bottom }]}>
      <Pressable onPress={onPress} disabled={disabled} style={styles.fabInner} android_ripple={{ color: '#ffffff44' }}>
        <Ionicons name={icon} size={30} color="#fff" />
      </Pressable>
    </View>
  );
}

// selection circle used when picking group members
export function CheckCircle({ checked }: { checked: boolean }) {
  const { colors } = useApp();
  return (
    <View
      style={[
        styles.check,
        { borderColor: checked ? colors.accent : colors.mutedBadge, backgroundColor: checked ? colors.accent : 'transparent' },
      ]}
    >
      {checked && <Ionicons name="checkmark" size={15} color="#fff" />}
    </View>
  );
}

export function Divider({ inset = 0 }: { inset?: number }) {
  const { colors } = useApp();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.divider, marginLeft: inset }} />;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', minHeight: 56, paddingRight: 16 },
  rowIcon: { width: 72, textAlign: 'center' },
  rowTitle: { fontSize: 16 },
  rowSub: { fontSize: 13, marginTop: 2 },
  section: { fontSize: 15, fontWeight: '600', paddingHorizontal: 20, paddingTop: 14, paddingBottom: 6 },
  dateWrap: { alignItems: 'center', marginVertical: 8 },
  date: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    color: '#fff',
    fontSize: 13,
    fontWeight: '500',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    overflow: 'hidden',
  },
  fab: {
    position: 'absolute',
    right: 18,
    width: 58,
    height: 58,
    borderRadius: 29,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  fabInner: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  check: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
