// Local sample data. All people, chats and pictures are fictional.

export type Contact = {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
  status: string; // "online" or "last seen ..."
  bio: string;
};

export type Reaction = { emoji: string; count: number; mine: boolean };

export type Message = {
  id: string;
  senderId: string; // 'me', a contact id, or the channel id
  text?: string;
  image?: string; // key of a picture in MEDIA
  caption?: string;
  time: number;
  read?: boolean;
  views?: number;
  reactions?: Reaction[];
  service?: boolean; // grey message in the middle, e.g. "Group created"
};

export type SharedFile = { id: string; name: string; size: string; time: number };
export type SharedLink = { id: string; url: string; title: string; description: string; time: number };

export type Chat = {
  id: string;
  type: 'private' | 'group' | 'channel';
  title: string;
  contactId?: string; // private chats
  memberIds?: string[]; // groups (without 'me')
  adminId?: string; // groups
  description?: string; // groups and channels
  link?: string; // channels
  subscribers?: number; // channels
  pinned?: boolean;
  muted?: boolean;
  unread?: number;
  messages: Message[];
  files?: SharedFile[];
  links?: SharedLink[];
};

export const ME = {
  id: 'me',
  name: 'Asem Alnaji',
  username: 'asem_dev',
  bio: 'Mobile developer in training',
};

export const DEMO_CODE = '12345';

export const COUNTRIES = [
  { name: 'Palestine', code: '+970', flag: '🇵🇸', sample: '599 123 456' },
  { name: 'Egypt', code: '+20', flag: '🇪🇬', sample: '100 123 4567' },
  { name: 'Jordan', code: '+962', flag: '🇯🇴', sample: '79 123 4567' },
  { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦', sample: '50 123 4567' },
  { name: 'Turkey', code: '+90', flag: '🇹🇷', sample: '532 123 4567' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧', sample: '7400 123456' },
  { name: 'United States', code: '+1', flag: '🇺🇸', sample: '201 555 0123' },
];

// pictures used in chats, shared media and the channel
export const MEDIA: Record<string, any> = {
  m1: require('../../assets/media/m1.jpg'),
  m2: require('../../assets/media/m2.jpg'),
  m3: require('../../assets/media/m3.jpg'),
  m4: require('../../assets/media/m4.jpg'),
  m5: require('../../assets/media/m5.jpg'),
  m6: require('../../assets/media/m6.jpg'),
  m7: require('../../assets/media/m7.jpg'),
  m8: require('../../assets/media/m8.jpg'),
};

// time helper: days ago + hour + minute
function t(daysAgo: number, hour: number, minute: number) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.getTime();
}

export const CONTACTS: Contact[] = [
  { id: 'c1', firstName: 'Lina', lastName: 'Haddad', username: 'lina_h', phone: '+970 599 210 334', status: 'online', bio: 'UI designer, coffee lover ☕' },
  { id: 'c2', firstName: 'Omar', lastName: 'Khaled', username: 'omar_k', phone: '+970 598 441 207', status: 'last seen recently', bio: 'React Native developer' },
  { id: 'c3', firstName: 'Sara', lastName: 'Nasser', username: 'sara_n', phone: '+970 597 302 118', status: 'last seen 5 minutes ago', bio: 'Always learning' },
  { id: 'c4', firstName: 'Yousef', lastName: 'Saleh', username: 'yousef_s', phone: '+970 599 776 540', status: 'last seen yesterday at 21:40', bio: 'Backend & databases' },
  { id: 'c5', firstName: 'Mona', lastName: 'Ali', username: 'mona_ali', phone: '+970 592 118 093', status: 'online', bio: 'QA engineer' },
  { id: 'c6', firstName: 'Karim', lastName: 'Fares', username: 'karim_f', phone: '+970 599 845 671', status: 'last seen within a week', bio: 'Photographer 📷' },
  { id: 'c7', firstName: 'Huda', lastName: 'Mansour', username: 'huda_m', phone: '+970 598 230 456', status: 'last seen recently', bio: 'Teacher' },
  { id: 'c8', firstName: 'Ahmad', lastName: 'Zaki', username: 'ahmad_z', phone: '+970 597 993 120', status: 'last seen 2 hours ago', bio: 'Football fan ⚽' },
  { id: 'c9', firstName: 'Rami', lastName: 'Odeh', username: 'rami_o', phone: '+970 599 102 887', status: 'online', bio: 'Product manager' },
  { id: 'c10', firstName: 'Dana', lastName: 'Issa', username: 'dana_i', phone: '+970 592 667 315', status: 'last seen recently', bio: 'Student at IUG' },
  { id: 'c11', firstName: 'Bilal', lastName: 'Hamdan', username: 'bilal_h', phone: '+970 598 554 902', status: 'last seen 3 days ago', bio: 'Gamer 🎮' },
  { id: 'c12', firstName: 'Nour', lastName: 'Taha', username: 'nour_t', phone: '+970 597 438 126', status: 'last seen recently', bio: 'Writer' },
];

export const CHATS: Chat[] = [
  {
    id: 'chat_c1',
    type: 'private',
    title: 'Lina Haddad',
    contactId: 'c1',
    pinned: true,
    messages: [
      { id: 'l1', senderId: 'c1', text: 'Hi! Did you see the new design for the app?', time: t(1, 18, 2) },
      { id: 'l2', senderId: 'me', text: 'Not yet, send it please 🙂', time: t(1, 18, 5), read: true },
      { id: 'l3', senderId: 'c1', image: 'm1', caption: 'The new login screen', time: t(1, 18, 7) },
      { id: 'l4', senderId: 'c1', image: 'm2', time: t(1, 18, 8) },
      { id: 'l5', senderId: 'me', text: 'Looks great! I like the colors.', time: t(1, 18, 12), read: true },
      { id: 'l6', senderId: 'c1', text: 'Thanks! I also took some photos at the beach last weekend', time: t(0, 9, 30) },
      { id: 'l7', senderId: 'c1', image: 'm3', caption: 'Sunset 🌅', time: t(0, 9, 31) },
      { id: 'l8', senderId: 'c1', image: 'm4', time: t(0, 9, 31) },
      { id: 'l9', senderId: 'me', text: 'Wow, beautiful!', time: t(0, 9, 45), read: true },
      { id: 'l10', senderId: 'c1', text: 'Are we still meeting tomorrow at 10?', time: t(0, 10, 15) },
    ],
    files: [
      { id: 'f1', name: 'Project_Report.pdf', size: '2.4 MB', time: t(3, 14, 0) },
      { id: 'f2', name: 'Login_Screens.fig', size: '8.1 MB', time: t(2, 11, 20) },
      { id: 'f3', name: 'Meeting_Notes.docx', size: '56 KB', time: t(1, 17, 50) },
    ],
    links: [
      { id: 'k1', url: 'https://reactnative.dev', title: 'React Native', description: 'Learn once, write anywhere.', time: t(4, 12, 0) },
      { id: 'k2', url: 'https://docs.expo.dev', title: 'Expo Documentation', description: 'Build one app that runs on Android, iOS and the web.', time: t(2, 16, 30) },
      { id: 'k3', url: 'https://reactnavigation.org', title: 'React Navigation', description: 'Routing and navigation for React Native apps.', time: t(1, 9, 10) },
    ],
  },
  {
    id: 'g_dev',
    type: 'group',
    title: 'Mobile Dev Team',
    memberIds: ['c2', 'c3', 'c4', 'c5', 'c9'],
    adminId: 'c2',
    description: 'Daily updates for our React Native project 📱',
    pinned: true,
    unread: 3,
    messages: [
      { id: 'g1', senderId: 'c2', text: 'Good morning team! Stand-up in 10 minutes.', time: t(1, 9, 0) },
      { id: 'g2', senderId: 'c3', text: 'I finished the contacts screen yesterday', time: t(1, 9, 4) },
      { id: 'g3', senderId: 'me', text: 'Nice work Sara 👏', time: t(1, 9, 6), read: true },
      { id: 'g4', senderId: 'c4', text: 'The API for messages is ready for testing', time: t(1, 9, 20) },
      { id: 'g5', senderId: 'c5', image: 'm5', caption: 'Bug on the settings page, see the screenshot', time: t(0, 8, 40) },
      { id: 'g6', senderId: 'c9', text: 'Let us fix it before the demo', time: t(0, 8, 45) },
      { id: 'g7', senderId: 'c2', text: 'Who can take it?', time: t(0, 8, 47) },
    ],
    files: [{ id: 'gf1', name: 'Sprint_Plan.xlsx', size: '120 KB', time: t(2, 10, 0) }],
    links: [{ id: 'gk1', url: 'https://github.com', title: 'GitHub', description: 'Where the world builds software.', time: t(2, 10, 5) }],
  },
  {
    id: 'ch_tech',
    type: 'channel',
    title: 'Tech Daily',
    description: 'Short daily news about mobile apps, AI and programming.',
    link: 'telechat.app/techdaily_demo',
    subscribers: 12480,
    muted: true,
    unread: 2,
    messages: [
      {
        id: 't1',
        senderId: 'ch_tech',
        text: '📱 React Native 0.88 is out! The new version makes apps start faster and improves the developer tools.',
        time: t(1, 12, 0),
        views: 8231,
        reactions: [
          { emoji: '👍', count: 214, mine: false },
          { emoji: '🔥', count: 87, mine: false },
        ],
      },
      {
        id: 't2',
        senderId: 'ch_tech',
        image: 'm6',
        caption: 'Our new office for the hackathon this weekend 🚀',
        time: t(0, 10, 20),
        views: 5120,
        reactions: [
          { emoji: '❤️', count: 152, mine: false },
          { emoji: '👏', count: 40, mine: false },
        ],
      },
      {
        id: 't3',
        senderId: 'ch_tech',
        text: '💡 Tip of the day: use FlatList instead of ScrollView for long lists. It only renders what is on the screen.',
        time: t(0, 13, 5),
        views: 2004,
        reactions: [{ emoji: '👍', count: 63, mine: false }],
      },
    ],
  },
  {
    id: 'chat_c2',
    type: 'private',
    title: 'Omar Khaled',
    contactId: 'c2',
    unread: 2,
    messages: [
      { id: 'o1', senderId: 'me', text: 'Can you review my pull request?', time: t(0, 11, 0), read: true },
      { id: 'o2', senderId: 'c2', text: 'Sure, give me 5 minutes', time: t(0, 11, 30) },
      { id: 'o3', senderId: 'c2', text: 'Done ✅ just one small comment', time: t(0, 11, 52) },
    ],
  },
  {
    id: 'chat_c3',
    type: 'private',
    title: 'Sara Nasser',
    contactId: 'c3',
    muted: true,
    unread: 5,
    messages: [
      { id: 's1', senderId: 'c3', text: 'Hey', time: t(0, 7, 50) },
      { id: 's2', senderId: 'c3', text: 'Did you finish the homework?', time: t(0, 7, 51) },
      { id: 's3', senderId: 'c3', text: 'I need help with question 3', time: t(0, 7, 52) },
      { id: 's4', senderId: 'c3', image: 'm7', time: t(0, 7, 53) },
      { id: 's5', senderId: 'c3', text: 'This one 👆', time: t(0, 7, 53) },
    ],
  },
  {
    id: 'g_trip',
    type: 'group',
    title: 'Weekend Trip',
    memberIds: ['c6', 'c7', 'c8', 'c10'],
    adminId: 'c6',
    description: 'Planning our trip to the sea 🏖️',
    muted: true,
    messages: [
      { id: 'w1', senderId: 'c6', text: 'We leave on Friday at 8 AM', time: t(2, 20, 0) },
      { id: 'w2', senderId: 'c7', text: 'I will bring the food', time: t(2, 20, 10) },
      { id: 'w3', senderId: 'c6', image: 'm8', caption: 'This is the place', time: t(2, 20, 15) },
      { id: 'w4', senderId: 'c8', text: 'Perfect, count me in!', time: t(2, 21, 2) },
    ],
  },
  {
    id: 'chat_c4',
    type: 'private',
    title: 'Yousef Saleh',
    contactId: 'c4',
    messages: [
      { id: 'y1', senderId: 'c4', text: 'The database is up again', time: t(2, 15, 0) },
      { id: 'y2', senderId: 'me', text: 'Thank you!', time: t(2, 15, 3), read: true },
    ],
  },
  {
    id: 'ch_campus',
    type: 'channel',
    title: 'Campus News',
    description: 'Announcements for students: exams, events and holidays.',
    link: 'telechat.app/campusnews_demo',
    subscribers: 3214,
    messages: [
      {
        id: 'cn1',
        senderId: 'ch_campus',
        text: '📢 The final exams schedule is now available on the student portal.',
        time: t(3, 10, 0),
        views: 2890,
        reactions: [{ emoji: '👍', count: 120, mine: false }],
      },
    ],
  },
  {
    id: 'chat_c5',
    type: 'private',
    title: 'Mona Ali',
    contactId: 'c5',
    messages: [
      { id: 'm1x', senderId: 'c5', text: 'All tests passed 🎉', time: t(4, 16, 20) },
    ],
  },
  {
    id: 'chat_c6',
    type: 'private',
    title: 'Karim Fares',
    contactId: 'c6',
    messages: [
      { id: 'k1x', senderId: 'me', text: 'Send me the photos when you can', time: t(6, 19, 0), read: true },
      { id: 'k2x', senderId: 'c6', text: 'Sure, tonight', time: t(6, 19, 30) },
    ],
  },
];

export function contactName(c: Contact) {
  return `${c.firstName} ${c.lastName}`.trim();
}
