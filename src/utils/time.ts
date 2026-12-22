// Small helpers to show times like Telegram does.

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function two(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

export function clock(time: number) {
  const d = new Date(time);
  return `${two(d.getHours())}:${two(d.getMinutes())}`;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

// chat list: today -> 10:15, this week -> Mon, older -> Dec 12
export function listTime(time: number) {
  const d = new Date(time);
  const now = new Date();
  if (sameDay(d, now)) return clock(time);
  const days = (now.getTime() - time) / 86400000;
  if (days < 7) return DAYS[d.getDay()];
  return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
}

// the date chip between messages
export function dayTitle(time: number) {
  const d = new Date(time);
  const now = new Date();
  if (sameDay(d, now)) return 'Today';
  const y = new Date();
  y.setDate(y.getDate() - 1);
  if (sameDay(d, y)) return 'Yesterday';
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function fullDate(time: number) {
  const d = new Date(time);
  return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()} at ${clock(time)}`;
}

export function isNewDay(prev: number | undefined, current: number) {
  if (prev === undefined) return true;
  return !sameDay(new Date(prev), new Date(current));
}

export function shortNumber(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace('.0', '')}K`;
  return `${n}`;
}
