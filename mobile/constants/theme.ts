// Tokens de design do EcoDrop — alinhados com @expo-google-fonts

export const Colors = {
  g1: '#0a2e1f',
  g2: '#145c3a',
  g3: '#1e8c58',
  gv: '#27c97a',
  gl: '#b7f0d4',
  azul: '#1976a8',
  terra: '#a0522d',
  bg: '#f7f4ef',
  branco: '#ffffff',
  cinza: '#6b7280',
  erro: '#e53e3e',
  sombra: 'rgba(10, 46, 31, 0.13)',
};

// Nomes exatos registrados pelo @expo-google-fonts no useFonts()
export const Fonts = {
  // Sora — corpo de texto
  light: 'Sora_300Light',
  regular: 'Sora_400Regular',
  medium: 'Sora_500Medium',
  semiBold: 'Sora_600SemiBold',
  bold: 'Sora_700Bold',
  extraBold: 'Sora_800ExtraBold',
  // Playfair Display — números e destaques
  displayBold: 'PlayfairDisplay_700Bold',
  displayBlack: 'PlayfairDisplay_900Black',
};

export const Radius = {
  sm: 10,
  md: 13,
  lg: 16,
  xl: 18,
  card: 18,
  pill: 50,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

// Compat: mantém o export 'theme' para não quebrar arquivos antigos
export const theme = {
  colors: Colors,
  fonts: {
    body: Fonts.regular,
    display: Fonts.displayBold,
  },
  radius: Radius,
  spacing: Spacing,
};
