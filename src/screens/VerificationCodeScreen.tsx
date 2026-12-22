import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { DEMO_CODE } from '../data/sampleData';
import { ScreenProps } from '../navigation/types';

// Screen 3: shows the number from screen 2 and five code boxes.
// The fixed demo code (12345) opens the chat list.
export default function VerificationCodeScreen({ navigation }: ScreenProps<'VerificationCode'>) {
  const { colors, myPhone } = useApp();
  const insets = useSafeAreaInsets();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  const input = useRef<React.ComponentRef<typeof TextInput>>(null);

  function onChange(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 5);
    setCode(digits);
    setError(false);
    if (digits.length === 5) {
      if (digits === DEMO_CODE) {
        // signed in: the chat list becomes the first screen
        navigation.reset({ index: 0, routes: [{ name: 'ChatList' }] });
      } else {
        setError(true);
      }
    }
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.screen, { backgroundColor: colors.bg, paddingTop: insets.top + 10 }]}>
      <Pressable onPress={() => navigation.goBack()} style={styles.back} hitSlop={10}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </Pressable>

      <View style={styles.body}>
        <View style={[styles.icon, { backgroundColor: colors.accent }]}>
          <Ionicons name="chatbubble-ellipses" size={40} color="#fff" />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Enter code</Text>
        <Text style={[styles.hint, { color: colors.subtext }]}>We've sent an SMS with the activation code to your phone</Text>
        <Text style={[styles.phone, { color: colors.text }]}>{myPhone()}</Text>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={[styles.link, { color: colors.accent }]}>Wrong number? Edit</Text>
        </Pressable>

        {/* five boxes; one hidden input holds the code */}
        <Pressable style={styles.boxes} onPress={() => input.current?.focus()}>
          {[0, 1, 2, 3, 4].map((i) => {
            const active = i === code.length;
            return (
              <View
                key={i}
                style={[
                  styles.box,
                  { borderColor: error ? colors.danger : active ? colors.accent : colors.mutedBadge },
                ]}
              >
                <Text style={[styles.digit, { color: colors.text }]}>{code[i] ?? ''}</Text>
              </View>
            );
          })}
        </Pressable>
        <TextInput
          ref={input}
          value={code}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={5}
          autoFocus
          caretHidden
          style={styles.hidden}
        />

        {error ? <Text style={[styles.demo, { color: colors.danger }]}>Invalid code, please try again.</Text> : null}
        <Text style={[styles.demo, { color: colors.subtext }]}>Demo code: {DEMO_CODE}</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', marginLeft: 4 },
  body: { flex: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 10 },
  icon: { width: 90, height: 90, borderRadius: 45, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  title: { fontSize: 22, fontWeight: '700' },
  hint: { fontSize: 15, textAlign: 'center', marginTop: 10, lineHeight: 21 },
  phone: { fontSize: 17, fontWeight: '600', marginTop: 8 },
  link: { fontSize: 15, marginTop: 10 },
  boxes: { flexDirection: 'row', marginTop: 30 },
  box: { width: 46, height: 54, borderWidth: 2, borderRadius: 8, marginHorizontal: 5, alignItems: 'center', justifyContent: 'center' },
  digit: { fontSize: 24, fontWeight: '600' },
  hidden: { position: 'absolute', opacity: 0, width: 1, height: 1 },
  demo: { marginTop: 18, fontSize: 14 },
});
