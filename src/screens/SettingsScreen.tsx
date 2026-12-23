import React from 'react';
import { ScrollView, View } from 'react-native';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import ProfileHeader from '../components/ProfileHeader';
import { Divider, Gap, ListRow, SectionTitle } from '../components/ui';
import { ACCENTS } from '../theme/colors';

// Screen 19: my account and the settings sections
export default function SettingsScreen({ navigation }: ScreenProps<'Settings'>) {
  const { colors, me, myPhone, theme, accentIndex, logOut } = useApp();

  return (
    <View style={{ flex: 1, backgroundColor: colors.section }}>
      <ProfileHeader title={me.name} subtitle="online" colorKey="me" onBack={() => navigation.goBack()} />
      <ScrollView>
        <SectionTitle title="Account" />
        <ListRow title={myPhone()} subtitle="Tap to change phone number" />
        <Divider inset={20} />
        <ListRow title={`@${me.username}`} subtitle="Username" />
        <Divider inset={20} />
        <ListRow title={me.bio} subtitle="Bio" />
        <Gap />

        <SectionTitle title="Settings" />
        <ListRow icon="notifications-outline" title="Notifications and Sounds" />
        <ListRow icon="lock-closed-outline" title="Privacy and Security" />
        <ListRow icon="pie-chart-outline" title="Data and Storage" />
        <ListRow
          icon="color-palette-outline"
          title="Chat Appearance"
          subtitle={`${theme === 'dark' ? 'Dark' : 'Light'} theme, ${ACCENTS[accentIndex].name}`}
          onPress={() => navigation.navigate('ChatAppearance')}
        />
        <ListRow icon="phone-portrait-outline" title="Devices" />
        <ListRow icon="language-outline" title="Language" value="English" />
        <Gap />

        <SectionTitle title="Help" />
        <ListRow icon="chatbubble-ellipses-outline" title="Ask a Question" />
        <ListRow icon="help-circle-outline" title="FAQ" />
        <ListRow icon="shield-checkmark-outline" title="Privacy Policy" />
        <Gap />

        <ListRow
          icon="log-out-outline"
          title="Log Out"
          color="#e53935"
          onPress={() => {
            logOut();
            navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
          }}
        />
        <Gap height={30} />
      </ScrollView>
    </View>
  );
}
