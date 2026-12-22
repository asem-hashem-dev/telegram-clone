// Colors used by the whole app.
// The theme (light / dark) and the accent color come from Chat Appearance (screen 20).

export type ThemeName = 'light' | 'dark';

export type Accent = {
  name: string;
  color: string; // buttons, links, badges, checks
  header: string; // top bar color in the light theme
  outLight: string; // my bubble in the light theme
  outDark: string; // my bubble in the dark theme
};

export const ACCENTS: Accent[] = [
  { name: 'Blue', color: '#2d7ff9', header: '#3b6ea8', outLight: '#e2f0ff', outDark: '#2a4f7a' },
  { name: 'Green', color: '#4fae4e', header: '#4a8e3a', outLight: '#dcf8c6', outDark: '#2e5a2b' },
  { name: 'Purple', color: '#8e6ad8', header: '#7b5bbf', outLight: '#ece3ff', outDark: '#4b3a75' },
  { name: 'Orange', color: '#f08a37', header: '#d9772c', outLight: '#ffecd9', outDark: '#6b4320' },
  { name: 'Pink', color: '#e05a8a', header: '#c94a78', outLight: '#ffe3ee', outDark: '#6e2d46' },
  { name: 'Cyan', color: '#2aa8b8', header: '#23899a', outLight: '#d9f6f9', outDark: '#1f5a63' },
];

export type Colors = {
  dark: boolean;
  accent: string;
  header: string;
  headerText: string;
  bg: string;
  card: string;
  section: string;
  text: string;
  subtext: string;
  divider: string;
  chatBg: string;
  inBubble: string;
  outBubble: string;
  outMeta: string;
  inMeta: string;
  inputBg: string;
  mutedBadge: string;
  danger: string;
};

export function getColors(theme: ThemeName, accent: Accent): Colors {
  if (theme === 'dark') {
    return {
      dark: true,
      accent: accent.color,
      header: '#212d3b',
      headerText: '#ffffff',
      bg: '#1d2733',
      card: '#1d2733',
      section: '#151e27',
      text: '#ffffff',
      subtext: '#7f8b97',
      divider: '#121a22',
      chatBg: '#0e1621',
      inBubble: '#182533',
      outBubble: accent.outDark,
      outMeta: '#7da8d3',
      inMeta: '#6d7f8f',
      inputBg: '#242f3d',
      mutedBadge: '#3e4a57',
      danger: '#ef5b5b',
    };
  }
  return {
    dark: false,
    accent: accent.color,
    header: accent.header,
    headerText: '#ffffff',
    bg: '#ffffff',
    card: '#ffffff',
    section: '#f0f2f5',
    text: '#000000',
    subtext: '#8a8a8a',
    divider: '#ececec',
    chatBg: '#e4e9f0',
    inBubble: '#ffffff',
    outBubble: accent.outLight,
    outMeta: '#5dae5b',
    inMeta: '#a1aab3',
    inputBg: '#f1f1f1',
    mutedBadge: '#c4c9cc',
    danger: '#e53935',
  };
}

// Telegram gives every user a color for the avatar and the name in groups.
export const AVATAR_COLORS = ['#e17076', '#faa774', '#a695e7', '#7bc862', '#6ec9cb', '#65aadd', '#ee7aae'];
export const NAME_COLORS = ['#d54953', '#e8892b', '#8365d1', '#3aa43a', '#2a9ea8', '#3f8fcf', '#d24c8c'];

export function colorIndex(key: string) {
  let sum = 0;
  for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
  return sum % AVATAR_COLORS.length;
}
