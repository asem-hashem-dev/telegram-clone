import React from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../store/AppContext';
import { ScreenProps } from '../navigation/types';
import AppBar from '../components/AppBar';
import Avatar from '../components/Avatar';
import Composer from '../components/Composer';
import MessageBubble from '../components/MessageBubble';
import { DateChip } from '../components/ui';
import { dayTitle, isNewDay } from '../utils/time';

// Screen 16: channel posts with views and reactions. Header opens channel info.
export default function ChannelFeedScreen({ navigation, route }: ScreenProps<'ChannelFeed'>) {
  const { colors, textSize, getChat, toggleMute, toggleReaction, sendMessage } = useApp();
  const insets = useSafeAreaInsets();
  const chat = getChat(route.params.chatId);
  if (!chat) return <View style={{ flex: 1, backgroundColor: colors.chatBg }} />;

  const isOwner = chat.adminId === 'me';
  const openInfo = () => navigation.navigate('ChannelInfo', { chatId: chat.id });
  const posts = [...chat.messages].reverse(); // inverted list: newest at the bottom

  return (
    <View style={{ flex: 1, backgroundColor: colors.chatBg }}>
      <AppBar
        title={chat.title}
        subtitle={`${chat.subscribers?.toLocaleString('en-US')} ${chat.subscribers === 1 ? 'subscriber' : 'subscribers'}`}
        onLeft={() => navigation.goBack()}
        avatar={<Avatar title={chat.title} colorKey={chat.id} size={40} />}
        onTitlePress={openInfo}
        right={[{ icon: 'ellipsis-vertical', onPress: openInfo }]}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <FlatList
          data={posts}
          inverted
          keyExtractor={(m) => m.id}
          contentContainerStyle={{ paddingVertical: 8 }}
          renderItem={({ item }) => {
            const i = chat.messages.indexOf(item);
            const dateChip = isNewDay(chat.messages[i - 1]?.time, item.time) ? <DateChip title={dayTitle(item.time)} /> : null;
            if (item.service) {
              return (
                <View>
                  {dateChip}
                  <DateChip title={item.text ?? ''} />
                </View>
              );
            }
            return (
              <View style={{ marginBottom: 6 }}>
                {dateChip}
                {/* posts always look like they come from the channel */}
                <MessageBubble
                  message={{ ...item, views: item.views ?? 1 }}
                  outgoing={false}
                  colors={colors}
                  fontSize={textSize}
                  senderName={chat.title}
                  senderColor={colors.accent}
                  wide
                  onImagePress={() => navigation.navigate('MediaViewer', { chatId: chat.id, messageId: item.id })}
                />
                {item.reactions?.length ? (
                  <View style={styles.reactions}>
                    {item.reactions.map((r) => (
                      <Pressable
                        key={r.emoji}
                        onPress={() => toggleReaction(chat.id, item.id, r.emoji)}
                        style={[styles.reaction, { backgroundColor: r.mine ? colors.accent : colors.inBubble }]}
                      >
                        <Text style={{ fontSize: 15 }}>{r.emoji}</Text>
                        <Text style={[styles.count, { color: r.mine ? '#fff' : colors.accent }]}>{r.count}</Text>
                      </Pressable>
                    ))}
                  </View>
                ) : null}
              </View>
            );
          }}
        />

        {isOwner ? (
          <Composer onSend={(text) => sendMessage(chat.id, text)} />
        ) : (
          <Pressable
            onPress={() => toggleMute(chat.id)}
            style={[styles.muteBar, { backgroundColor: colors.card, paddingBottom: insets.bottom }]}
            android_ripple={{ color: colors.divider }}
          >
            <Text style={[styles.muteText, { color: colors.accent }]}>{chat.muted ? 'UNMUTE' : 'MUTE'}</Text>
          </Pressable>
        )}
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  reactions: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 12, marginTop: 4 },
  reaction: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, paddingHorizontal: 9, paddingVertical: 4, marginRight: 6, elevation: 1 },
  count: { fontSize: 13, fontWeight: '600', marginLeft: 4 },
  muteBar: { alignItems: 'center', justifyContent: 'center', minHeight: 50, elevation: 6 },
  muteText: { fontSize: 15, fontWeight: '700', letterSpacing: 0.5, paddingVertical: 15 },
});
