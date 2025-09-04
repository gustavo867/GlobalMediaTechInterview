/**
 * Color Palette
 * 
 * This app uses a primary blue theme with supporting neutral and accent colors.
 * Each theme (light/dark) has matching roles: text, background, tint, icon, borders, 
 * cards, success/error/warning states, etc.
 */

const tintColorLight = '#0A84FF'; // iOS-like system blue
const tintColorDark = '#4DA3FF';

export const Colors = {
  light: {
    text: '#11181C',
    background: '#FFFFFF',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,

    // Extended Palette
    primary: '#0A84FF',   // main blue
    primaryLight: '#66B3FF',
    primaryDark: '#005BB5',

    secondary: '#5AC8FA', // teal-blue
    accent: '#34C759',    // green accent

    border: '#E5E5EA',
    card: '#F2F2F7',

    success: '#28CD41',
    error: '#FF3B30',
    warning: '#FF9500',
  },
  dark: {
    text: '#ECEDEE',
    background: '#1C1C1E',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,

    // Extended Palette
    primary: '#4DA3FF',
    primaryLight: '#66BFFF',
    primaryDark: '#0077CC',

    secondary: '#64D2FF', // brighter teal-blue
    accent: '#30D158',    // green accent

    border: '#2C2C2E',
    card: '#2C2C2E',

    success: '#32D74B',
    error: '#FF453A',
    warning: '#FF9F0A',
  },
};