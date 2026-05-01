export const WEDDING = {
  groom: 'Nahla Shareen P.P',
  bride: 'Shifas A.M',
  date: '2026-05-16',
  time: '10:30',
  dateDisplay: 'Saturday · 16 May 2026 · 10:30 AM',
  // IST is UTC+5:30
  targetDate: new Date('2026-05-16T10:30:00+05:30'),
  reminderDate: new Date('2026-05-16T10:00:00+05:30'),
  venue: {
    name: 'Keyath Convention Centre, Maryad',
    lat: 11.1008592,
    lng: 76.0793814,
    mapUrl: 'https://maps.app.goo.gl/np6xG2b86ZJrfsa8A',
  },
} as const;

export const THEME_COLORS = {
  light: {
    bg: '#FAF6F0',
    surface: '#FFFFFF',
    primary: '#C5943A',
    secondary: '#2D6A4F',
    text: '#1A1209',
    textSecondary: '#6B5B3E',
    border: '#E8D5B0',
  },
  dark: {
    bg: '#0D0A07',
    surface: '#1A1510',
    primary: '#D4A84B',
    secondary: '#3A8C65',
    text: '#F5EDD8',
    textSecondary: '#A89070',
    border: '#2C2318',
  },
} as const;

export type ThemeMode = 'system' | 'light' | 'dark';
export type Language = 'en' | 'ar' | 'ml';
