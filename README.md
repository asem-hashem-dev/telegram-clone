# TeleChat – Messaging App UI in React Native

Final project for **MOBC4307 – Cross-Platform Mobile Development**.

TeleChat recreates the main screens of a modern messaging app (the Telegram for Android
layout was used as the reference) with **React Native + Expo**. It has its own name, logo,
colors and content. All people, chats, pictures and phone numbers are fictional, and
everything is stored locally on the device (AsyncStorage) – there is no server and no real login.

> This is a student project for learning. It is not connected to or endorsed by Telegram.

## Demo login

| Step | Value |
|------|-------|
| Country | any (the dialing code changes with the country) |
| Phone number | any 7+ digits (spaces are added while you type), or tap **Use sample number** |
| **Verification code** | **`12345`** |

## Run it

Requirements: Node.js 20+ and the **Expo Go** app on an Android phone/emulator
(or Xcode simulator on macOS).

```bash
git clone <this-repo-url>
cd telegram-clone
npm install
npx expo start
```

Then:

- press **a** to open the Android emulator, or
- scan the QR code with Expo Go on your phone (same Wi-Fi network).

Type check: `npx tsc --noEmit`

### Install on an Android phone without Expo Go (optional)

With Android Studio / the Android SDK and a JDK installed, connect the phone with USB
(Developer options → USB debugging) and run:

```bash
npx expo run:android --variant release
```

This builds a standalone app called **TeleChat** and installs it on the phone.
On Windows, build from a folder whose path has only English letters (the Android tools
fail on paths with Arabic letters).

## The 20 screens

| # | Screen | File |
|---|--------|------|
| 1 | Welcome (6 intro pages you can swipe) | `src/screens/WelcomeScreen.tsx` |
| 2 | Phone Number (country picker) | `PhoneNumberScreen.tsx` |
| 3 | Verification Code | `VerificationCodeScreen.tsx` |
| 4 | Chat List (pinned, unread, muted, side menu, compose) | `ChatListScreen.tsx` |
| 5 | Global Search (Chats / Messages) | `GlobalSearchScreen.tsx` |
| 6 | Contacts (A–Z) | `ContactsScreen.tsx` |
| 7 | New Message | `NewMessageScreen.tsx` |
| 8 | Private Chat | `PrivateChatScreen.tsx` |
| 9 | Contact Profile | `ContactProfileScreen.tsx` |
| 10 | Shared Media (Media / Files / Links) | `SharedMediaScreen.tsx` |
| 11 | Media Viewer (swipe between photos) | `MediaViewerScreen.tsx` |
| 12 | Group Chat | `GroupChatScreen.tsx` |
| 13 | Group Info | `GroupInfoScreen.tsx` |
| 14 | New Group – Select Members | `NewGroupMembersScreen.tsx` |
| 15 | New Group – Details | `NewGroupDetailsScreen.tsx` |
| 16 | Channel Feed (views, reactions) | `ChannelFeedScreen.tsx` |
| 17 | Channel Info | `ChannelInfoScreen.tsx` |
| 18 | New Channel | `NewChannelScreen.tsx` |
| 19 | Settings (with Log Out) | `SettingsScreen.tsx` |
| 20 | Chat Appearance (theme, accent, text size, live preview) | `ChatAppearanceScreen.tsx` |

## Project structure

```
App.tsx                  navigation stack (React Navigation native-stack)
src/
  data/sampleData.ts     fictional contacts, chats, channels, demo code
  store/AppContext.tsx   app state (login, chats, theme, accent, text size) with React Context,
                         saved on the phone with AsyncStorage
  theme/colors.ts        light / dark palettes and accent colors
  components/            reusable UI: MessageBubble, MessageList, ChatRow,
                         ContactRow, AppBar, Composer, Avatar, ProfileHeader, ui
  screens/               the 20 screens
  utils/time.ts          time and date formatting
assets/media/            sample pictures (m1–m8.jpg, drawn for this project)
ai/                      AI prompts and outputs used in the project
```

## Libraries

- Expo SDK 58, React Native, TypeScript
- `@react-navigation/native` + `@react-navigation/native-stack`
- `react-native-safe-area-context`, `react-native-screens`
- `@expo/vector-icons` (Ionicons)
- `@react-native-async-storage/async-storage` (keeps the login, chats and settings after the app is closed)

## How some things work

- **Sending a message** adds a bubble with a single check; after 1.5 s it becomes "read" (double check).
- **Create group / channel** saves it in the app state, so it appears in the chat list and its name
  and description are used in the chat, the feed and the info screen.
- **Chat Appearance** changes one shared state (`theme`, `accentIndex`, `textSize`), so every screen
  updates at once. The preview uses the same `MessageBubble` component as the real chats.
- **Staying logged in:** the state is saved on the phone after every change and read again when the
  app opens, so closing the app keeps the login, the new messages and the settings.
  **Settings → Log Out** forgets the login and resets the sample data.
- **Keyboard:** the message box moves up above the keyboard, so you always see what you type.

## AI usage

See [`ai/PROMPTS.md`](ai/PROMPTS.md).
