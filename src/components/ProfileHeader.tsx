import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import Avatar from './Avatar';

// Big colored header of profile / group info / channel info screens.
export default function ProfileHeader({
  title,
  subtitle,
  colorKey,
  onBack,
  icon,
}: {
  title: string;
  subtitle: string;
  colorKey: string;
  onBack: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.header, { backgroundColor: colors.header, paddingTop: insets.top }]}>
      <View style={styles.top}>
        <Pressable onPress={onBack} style={styles.icon} hitSlop={8}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <View style={{ flex: 1 }} />
        <Ionicons name="ellipsis-vertical" size={22} color="#fff" style={{ padding: 12 }} />
      </View>
      <View style={styles.person}>
        <Avatar title={title} colorKey={colorKey} size={72} icon={icon} />
        <View style={{ marginLeft: 18, flex: 1 }}>
          <Text style={styles.name} numberOfLines={2}>
            {title}
          </Text>
          <Text style={styles.status}>{subtitle}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingBottom: 22, elevation: 4 },
  top: { flexDirection: 'row', alignItems: 'center', height: 56, paddingHorizontal: 4 },
  icon: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  person: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 4 },
  name: { color: '#fff', fontSize: 21, fontWeight: '700' },
  status: { color: '#ffffffb3', fontSize: 15, marginTop: 4 },
});
