export type ThemeSliceType = {
  currentTheme: COLOR_THEME
}

export enum COLOR_THEME {
  DARK = 'dark',
  LIGHT = 'light',
}

// Define color variables for Light Theme
const lightThemeColors = {
  primaryColor: '#10B346',
  primaryColorLight: 'rgb(16, 179, 70, .85)',
  grey2: '#1d1d1d',
  grey3: 'rgba(0, 0, 0, 0.04)',
  segmentedBg: '#f5f5f5',
  borderColor: 'rgba(0, 0, 0, 0.06)',
  black: '#000000',
  textPrimary: 'rgba(0, 0, 0, 0.88)',
  linkColor: '#1890FF',
  linkActive: '#096DD9',
  linkHover: '#40A9FF',
  disabled: '#f0f0f0',
  white: '#ffffff',
  tertiary: 'rgba(0, 0, 0, 0.45)',
  secondary: 'rgba(0, 0, 0, 0.65)',
  tableRowSelectedHeaderBg: '#fafafa',
  inputShadow: '0 0 0 2px rgba(0, 0, 0, 0.1)',
  layoutBg: '#141414',
  lightBg: 'rgba(0, 0, 0, 0.02)',
  textDisabled: 'rgba(255, 255, 255, 0.16)',
  // alert messages color
  errorBg: '#FFF2F0',
  errorBorder: '#FFCCC7',
  successBg: '#F6FFED',
  successBorder: '#B7EB8F',
  warningBg: '#FFFBE6',
  warningBorder: '#FFE58F',
  infoBg: '#DAF2DE',
  // slider colors
  darkgreen: '#001A0C',
  darkgreen2: 'rgba(0, 26, 12, 0.2)',
  railBg: 'rgba(255, 255, 255, 0.12)',
}

// Define color variables for Dark Theme
const darkThemeColors = {
  grey2: '#ffffff',
  layoutBg: '#121212',
  borderColor2: '#424242',
  tertiary: 'rgba(255, 255, 255, 0.45)',
  borderColor: 'rgba(255, 255, 255, 0.06)',
  modalBg: '#141414',
  trackBg: '#303030',
  textPrimary: 'rgba(255, 255, 255, 0.88)',
  white85: 'rgba(255, 255, 255, 0.85)',
  // alert messages color
  infoBg: '#112017',
  successBg: '#162312',
  successBorder: '#274916',
  errorBg: '#2C1618',
  errorBorder: '#5B2526',
  warningBg: '#2B2111',
  warningBorder: '#594214',
  // slider colors
  darkgreen: lightThemeColors.primaryColor,
  // date picker
  CellRangeBg: '#287C38',
  // collapse
  collapseBg: '#1f1f1f',
}

export { lightThemeColors, darkThemeColors }
