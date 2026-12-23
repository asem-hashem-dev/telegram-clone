import React, { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { COUNTRIES } from '../data/sampleData';
import { ScreenProps } from '../navigation/types';

// adds spaces while typing, in the same groups as the country's sample number
// e.g. Palestine "599 123 456": 599123456 -> "599 123 456"
function formatNumber(text: string, sample: string) {
  const groups = sample.split(' ').map((g) => g.length);
  const max = groups.reduce((a, b) => a + b, 0);
  const digits = text.replace(/\D/g, '').slice(0, max);
  const parts: string[] = [];
  let i = 0;
  for (const size of groups) {
    if (i >= digits.length) break;
    parts.push(digits.slice(i, i + size));
    i += size;
  }
  return parts.join(' ');
}

// Screen 2: country selector, dialing code, phone number and Continue
export default function PhoneNumberScreen({ navigation }: ScreenProps<'PhoneNumber'>) {
  const { colors, setPhone } = useApp();
  const insets = useSafeAreaInsets();
  const [countryIndex, setCountryIndex] = useState(0);
  const [number, setNumber] = useState('');
  const [picking, setPicking] = useState(false);

  const country = COUNTRIES[countryIndex];
  const canContinue = number.replace(/\D/g, '').length >= 7;

  function onContinue() {
    setPhone(countryIndex, number);
    navigation.navigate('VerificationCode');
  }

  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.screen, { backgroundColor: colors.bg, paddingTop: insets.top + 10 }]}>
      <Pressable onPress={() => navigation.goBack()} style={styles.back} hitSlop={10}>
        <Ionicons name="arrow-back" size={24} color={colors.text} />
      </Pressable>

      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.text }]}>Your phone number</Text>
        <Text style={[styles.hint, { color: colors.subtext }]}>Please confirm your country code{'\n'}and enter your phone number.</Text>

        {/* country selector */}
        <Text style={[styles.label, { color: colors.accent }]}>Country</Text>
        <Pressable onPress={() => setPicking(true)} style={[styles.field, { borderColor: colors.accent }]}>
          <Text style={{ fontSize: 22, marginRight: 10 }}>{country.flag}</Text>
          <Text style={[styles.fieldText, { color: colors.text, flex: 1 }]}>{country.name}</Text>
          <Ionicons name="chevron-down" size={20} color={colors.subtext} />
        </Pressable>

        {/* code + number */}
        <Text style={[styles.label, { color: colors.accent }]}>Phone number</Text>
        <View style={[styles.field, { borderColor: colors.accent }]}>
          <Text style={[styles.fieldText, { color: colors.text, width: 62 }]}>{country.code}</Text>
          <View style={[styles.split, { backgroundColor: colors.divider }]} />
          <TextInput
            value={number}
            onChangeText={(t) => setNumber(formatNumber(t, country.sample))}
            placeholder={country.sample}
            placeholderTextColor={colors.subtext}
            keyboardType="phone-pad"
            style={[styles.fieldText, styles.input, { color: colors.text }]}
          />
        </View>

        <Pressable onPress={() => setNumber(country.sample)}>
          <Text style={[styles.sample, { color: colors.accent }]}>Use sample number</Text>
        </Pressable>
      </View>

      <Pressable
        onPress={onContinue}
        disabled={!canContinue}
        style={[styles.button, { backgroundColor: canContinue ? colors.accent : colors.mutedBadge, marginBottom: insets.bottom + 20 }]}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </Pressable>

      {/* list of countries */}
      <Modal visible={picking} animationType="slide" onRequestClose={() => setPicking(false)}>
        <View style={{ flex: 1, backgroundColor: colors.bg }}>
          <View style={[styles.modalBar, { backgroundColor: colors.header, paddingTop: insets.top }]}>
            <Pressable onPress={() => setPicking(false)} style={styles.back}>
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </Pressable>
            <Text style={styles.modalTitle}>Choose a country</Text>
          </View>
          <FlatList
            data={COUNTRIES}
            keyExtractor={(c) => c.name}
            renderItem={({ item, index }) => (
              <Pressable
                style={styles.countryRow}
                android_ripple={{ color: colors.divider }}
                onPress={() => {
                  setCountryIndex(index); // the dialing code changes with the country
                  setNumber(formatNumber(number, item.sample));
                  setPicking(false);
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 16 }}>{item.flag}</Text>
                <Text style={{ flex: 1, fontSize: 16, color: colors.text }}>{item.name}</Text>
                <Text style={{ fontSize: 16, color: colors.subtext }}>{item.code}</Text>
              </Pressable>
            )}
          />
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', marginLeft: 4 },
  body: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
  hint: { fontSize: 15, textAlign: 'center', marginTop: 10, marginBottom: 30, lineHeight: 21 },
  label: { fontSize: 13, marginBottom: 6, marginTop: 16 },
  field: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderRadius: 8, height: 54, paddingHorizontal: 14 },
  fieldText: { fontSize: 17 },
  split: { width: 1, height: 28, marginHorizontal: 10 },
  input: { flex: 1, height: '100%' },
  sample: { marginTop: 14, fontSize: 15, textAlign: 'right' },
  button: { height: 50, borderRadius: 8, marginHorizontal: 24, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  modalBar: { flexDirection: 'row', alignItems: 'center', paddingBottom: 4 },
  modalTitle: { color: '#fff', fontSize: 19, fontWeight: '600' },
  countryRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, height: 56 },
});
