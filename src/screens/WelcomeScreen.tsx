import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';

// Screen 1: logo, short introduction and Start Messaging
export default function WelcomeScreen({ navigation }: ScreenProps<'Welcome'>) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { backgroundColor: colors.bg, paddingTop: insets.top, paddingBottom: insets.bottom + 24 }]}>
      <View style={styles.middle}>
        <View style={[styles.logo, { backgroundColor: colors.accent }]}>
          <Ionicons name="chatbubbles" size={66} color="#fff" />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>TeleChat</Text>
        <Text style={[styles.intro, { color: colors.subtext }]}>
          Chat with <Text style={styles.bold}>friends</Text>, <Text style={styles.bold}>groups</Text> and{' '}
          <Text style={styles.bold}>channels</Text>.{'\n'}Simple, quick and private.
        </Text>
        <View style={styles.dots}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <View key={i} style={[styles.dot, { backgroundColor: i === 0 ? colors.accent : colors.mutedBadge }]} />
          ))}
        </View>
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
  screen: { flex: 1, paddingHorizontal: 24 },
  middle: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 140, height: 140, borderRadius: 70, alignItems: 'center', justifyContent: 'center', marginBottom: 32 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 14 },
  intro: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  bold: { fontWeight: '700', color: undefined },
  dots: { flexDirection: 'row', marginTop: 40 },
  dot: { width: 7, height: 7, borderRadius: 4, marginHorizontal: 4 },
  button: { height: 50, borderRadius: 8, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
