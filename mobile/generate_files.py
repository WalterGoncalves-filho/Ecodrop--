import os

base_dir = r"d:\Projetos\Ecodrop--\mobile"

files = {
    r"constants\theme.ts": """export const theme = {
  colors: {
    g1: '#0a2e1f', g2: '#145c3a', g3: '#1e8c58', gv: '#27c97a', gl: '#b7f0d4',
    azul: '#1976a8', terra: '#a0522d', bg: '#f7f4ef', branco: '#fff', cinza: '#6b7280', erro: '#e53e3e',
    sombra: 'rgba(10, 46, 31, 0.13)'
  },
  fonts: { body: 'Sora', display: 'PlayfairDisplay' },
  radius: { sm: 10, md: 13, lg: 16, xl: 18, card: 18 },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 }
};""",

    r"app\_layout.tsx": """import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import * as SplashScreen from 'expo-splash-screen';

const queryClient = new QueryClient();

export default function RootLayout() {
  const [loaded] = useFonts({
    Sora: require('../assets/fonts/Sora-Regular.ttf'),
    PlayfairDisplay: require('../assets/fonts/PlayfairDisplay-Bold.ttf'),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="profile/index" />
            <Stack.Screen name="ranking/index" />
            <Stack.Screen name="+not-found" />
          </Stack>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}""",

    r"app\(auth)\_layout.tsx": """import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: 'transparent' } }}>
      <Stack.Screen name="splash" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}""",

    r"app\(tabs)\_layout.tsx": """import { Tabs } from 'expo-router';
import { theme } from '@/constants/theme';
import { View, Text } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: theme.colors.branco,
        height: 72,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: theme.colors.sombra,
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 10,
        position: 'absolute',
      },
      tabBarActiveTintColor: theme.colors.gv,
      tabBarInactiveTintColor: theme.colors.cinza,
      tabBarLabelStyle: { fontFamily: theme.fonts.body, fontSize: 12 },
    }}>
      <Tabs.Screen name="index" options={{ title: 'Início', tabBarIcon: () => <Text>🏠</Text> }} />
      <Tabs.Screen name="map" options={{ title: 'Mapa', tabBarIcon: () => <Text>🗺️</Text> }} />
      <Tabs.Screen name="wallet" options={{ title: 'Carteira', tabBarIcon: () => <Text>💰</Text> }} />
      <Tabs.Screen name="partners" options={{ title: 'Parceiros', tabBarIcon: () => <Text>🏪</Text> }} />
      <Tabs.Screen name="services" options={{ title: 'Serviços', tabBarIcon: () => <Text>🎧</Text> }} />
    </Tabs>
  );
}""",

    r"app\(auth)\splash.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'expo-router';

export default function Splash() {
  const router = useRouter();
  return (
    <LinearGradient colors={[theme.colors.g1, theme.colors.g2, theme.colors.azul]} style={styles.container} start={{x: 0, y: 0}} end={{x: 1, y: 1}}>
      <Text style={styles.title}>EcoDrop</Text>
      <Text style={styles.badge}>Recicle · Ganhe · Preserve</Text>
      <View style={styles.footer}>
        <Button title="Entrar na minha conta" onPress={() => router.push('/(auth)/login')} variant="primary" />
        <Button title="Criar conta gratuita" onPress={() => router.push('/(auth)/register')} variant="ghost" />
      </View>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' }, title: { fontSize: 40, color: '#fff', fontFamily: theme.fonts.display }, badge: { color: '#fff', marginTop: 10 }, footer: { position: 'absolute', bottom: 40, width: '100%', paddingHorizontal: 20 } });""",

    r"app\(auth)\login.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { FormGroup } from '@/components/forms/FormGroup';
import { useRouter } from 'expo-router';

export default function Login() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo de volta! 🌿</Text>
      <Text style={styles.subtitle}>Entre para continuar reciclando</Text>
      <FormGroup label="Email" placeholder="seu@email.com" />
      <FormGroup label="Senha" placeholder="********" secureTextEntry />
      <Button title="Entrar" onPress={() => router.replace('/(tabs)/')} variant="primary" />
      <Button title="Criar conta" onPress={() => router.push('/(auth)/register')} variant="ghost" />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, backgroundColor: theme.colors.bg, justifyContent: 'center' }, title: { fontSize: 24, fontFamily: theme.fonts.display, color: theme.colors.g1 }, subtitle: { marginBottom: 20, color: theme.colors.cinza } });""",

    r"app\(auth)\register.tsx": """import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { FormGroup } from '@/components/forms/FormGroup';
import { MaskedInput } from '@/components/forms/MaskedInput';
import { useRouter } from 'expo-router';

export default function Register() {
  const router = useRouter();
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Criar conta 🌱</Text>
      <View style={{flexDirection: 'row', gap: 10}}>
        <View style={{flex: 1}}><FormGroup label="Nome" placeholder="Nome" /></View>
        <View style={{flex: 1}}><FormGroup label="Sobrenome" placeholder="Sobrenome" /></View>
      </View>
      <MaskedInput label="CPF" mask="999.999.999-99" placeholder="000.000.000-00" />
      <FormGroup label="Email" placeholder="seu@email.com" />
      <FormGroup label="Senha" placeholder="********" secureTextEntry />
      <FormGroup label="Confirmar Senha" placeholder="********" secureTextEntry />
      <Button title="Criar minha conta" onPress={() => {}} variant="primary" />
      <Button title="Já tenho conta" onPress={() => router.back()} variant="ghost" />
    </ScrollView>
  );
}
const styles = StyleSheet.create({ container: { padding: 20, backgroundColor: theme.colors.bg, flexGrow: 1, justifyContent: 'center' }, title: { fontSize: 24, fontFamily: theme.fonts.display, color: theme.colors.g1, marginBottom: 20 } });""",

    r"app\(tabs)\index.tsx": """import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { theme } from '@/constants/theme';
import { VoucherCard } from '@/components/ui/VoucherCard';

export default function Home() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Olá, Usuário 👋</Text>
      <Text style={styles.subheader}>Sua floresta agradece!</Text>
      <VoucherCard saldo={150} nivel={2} nomeNivel="Muda" />
    </ScrollView>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: theme.colors.bg, padding: 20, paddingTop: 50 }, header: { fontSize: 24, fontFamily: theme.fonts.display, color: theme.colors.g1 }, subheader: { color: theme.colors.cinza, marginBottom: 20 } });""",

    r"app\(tabs)\map.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function MapScreen() {
  return (
    <View style={styles.container}>
      <Text>Mapa - Marcadores e Filtros aqui</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' } });""",

    r"app\(tabs)\wallet.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Wallet() {
  return (
    <View style={styles.container}>
      <Text>Carteira e Transações</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' } });""",

    r"app\(tabs)\partners.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Partners() {
  return (
    <View style={styles.container}>
      <Text>Parceiros</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' } });""",

    r"app\(tabs)\services.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Services() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Auto Atendimento</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, paddingTop: 50 }, title: { fontSize: 24, fontFamily: theme.fonts.display } });""",

    r"app\profile\index.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';
import { Button } from '@/components/ui/Button';

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <Button title="Sair" onPress={() => {}} variant="danger" />
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, paddingTop: 50 }, title: { fontSize: 24, fontFamily: theme.fonts.display, marginBottom: 20 } });""",

    r"app\ranking\index.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export default function Ranking() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ranking</Text>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 20, paddingTop: 50 }, title: { fontSize: 24, fontFamily: theme.fonts.display } });""",

    r"app\+not-found.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text>Página não encontrada</Text>
      <Link href="/">Voltar</Link>
    </View>
  );
}
const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center' } });""",

    r"components\ui\Button.tsx": """import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { theme } from '@/constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export function Button({ title, onPress, variant = 'primary', loading, disabled, fullWidth = true }: any) {
  const isPrimary = variant === 'primary';
  const Wrapper: any = isPrimary ? LinearGradient : TouchableOpacity;
  const wrapperProps = isPrimary ? { colors: [theme.colors.gv, '#1fa865'], style: [styles.btn, fullWidth && styles.full] } : { style: [styles.btn, fullWidth && styles.full, variant === 'ghost' && styles.ghost, variant === 'danger' && styles.danger] };
  
  return (
    <TouchableOpacity onPress={onPress} disabled={disabled || loading} activeOpacity={0.9}>
      <Wrapper {...wrapperProps}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={[styles.text, variant === 'ghost' && styles.ghostText]}>{title}</Text>}
      </Wrapper>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({ btn: { padding: 16, borderRadius: theme.radius.lg, alignItems: 'center', justifyContent: 'center', marginVertical: 8 }, full: { width: '100%' }, text: { color: '#fff', fontFamily: theme.fonts.body, fontWeight: 'bold' }, ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#fff' }, ghostText: { color: theme.colors.g1 }, danger: { backgroundColor: theme.colors.erro } });""",

    r"components\ui\Card.tsx": """import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@/constants/theme';

export function Card({ children, style, onPress }: any) {
  const Comp = onPress ? TouchableOpacity : View;
  return <Comp style={[styles.card, style]} onPress={onPress} activeOpacity={0.98}>{children}</Comp>;
}
const styles = StyleSheet.create({ card: { backgroundColor: theme.colors.branco, borderRadius: theme.radius.card, padding: 16, shadowColor: theme.colors.sombra, shadowOpacity: 1, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 4, marginVertical: 8 } });""",

    r"components\ui\VoucherCard.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '@/constants/theme';

export function VoucherCard({ saldo, nivel, nomeNivel }: any) {
  return (
    <LinearGradient colors={[theme.colors.g2, theme.colors.gv]} style={styles.card}>
      <Text style={styles.level}>Nível {nivel} · {nomeNivel} 🌿</Text>
      <Text style={styles.saldo}>{saldo} <Text style={{fontSize: 20}}>Pts</Text></Text>
      <Text style={styles.status}>♻️ Ativo</Text>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({ card: { padding: 20, borderRadius: theme.radius.card, marginVertical: 10 }, level: { color: '#fff', opacity: 0.8 }, saldo: { color: '#fff', fontSize: 40, fontFamily: theme.fonts.display, marginVertical: 10 }, status: { color: '#fff', fontWeight: 'bold' } });""",

    r"components\ui\Badge.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export function Badge({ text, variant }: any) {
  return (
    <View style={[styles.badge, { backgroundColor: theme.colors.gl }]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}
const styles = StyleSheet.create({ badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 }, text: { color: theme.colors.g1, fontSize: 12, fontWeight: 'bold' } });""",

    r"components\ui\LevelBar.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export function LevelBar({ nivel, xpTotal, progresso }: any) {
  return (
    <View style={styles.container}>
      <Text>Nível {nivel}</Text>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${progresso}%` }]} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({ container: { marginVertical: 10 }, barBg: { height: 10, backgroundColor: theme.colors.cinza, borderRadius: 5, marginTop: 5 }, barFill: { height: '100%', backgroundColor: theme.colors.gv, borderRadius: 5 } });""",

    r"components\ui\MissionCard.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { theme } from '@/constants/theme';

export function MissionCard({ mission }: any) {
  return (
    <Card>
      <Text style={styles.title}>{mission?.title || 'Missão'}</Text>
    </Card>
  );
}
const styles = StyleSheet.create({ title: { fontWeight: 'bold', color: theme.colors.g1 } });""",

    r"components\ui\RankingCard.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { theme } from '@/constants/theme';

export function RankingCard({ data }: any) {
  return (
    <Card style={styles.card}>
      <Text>{data?.name || 'Jogador'}</Text>
    </Card>
  );
}
const styles = StyleSheet.create({ card: { flexDirection: 'row', justifyContent: 'space-between' } });""",

    r"components\forms\MaskedInput.tsx": """import { View, Text, TextInput, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export function MaskedInput({ label, mask, ...props }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} {...props} />
    </View>
  );
}
const styles = StyleSheet.create({ container: { marginBottom: 15 }, label: { fontSize: 12, fontWeight: 'bold', color: theme.colors.g1, marginBottom: 5, textTransform: 'uppercase' }, input: { borderWidth: 1.5, borderColor: theme.colors.cinza, borderRadius: theme.radius.md, padding: 12, fontFamily: theme.fonts.body } });""",

    r"components\forms\FormGroup.tsx": """import { View, Text, TextInput, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export function FormGroup({ label, ...props }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} {...props} />
    </View>
  );
}
const styles = StyleSheet.create({ container: { marginBottom: 15 }, label: { fontSize: 12, fontWeight: 'bold', color: theme.colors.g1, marginBottom: 5, textTransform: 'uppercase' }, input: { borderWidth: 1.5, borderColor: theme.colors.cinza, borderRadius: theme.radius.md, padding: 12, fontFamily: theme.fonts.body } });""",

    r"components\common\Header.tsx": """import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '@/constants/theme';
import { useRouter } from 'expo-router';

export function Header({ title, showBack }: any) {
  const router = useRouter();
  return (
    <View style={styles.header}>
      {showBack && <TouchableOpacity onPress={() => router.back()}><Text>Voltar</Text></TouchableOpacity>}
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}
const styles = StyleSheet.create({ header: { flexDirection: 'row', alignItems: 'center', padding: 16, paddingTop: 40, backgroundColor: theme.colors.bg }, title: { fontSize: 18, fontWeight: 'bold', color: theme.colors.g1, marginLeft: 10 } });""",

    r"components\common\OfflineBanner.tsx": """import { View, Text, StyleSheet } from 'react-native';

export function OfflineBanner() {
  return (
    <View style={styles.banner}>
      <Text style={styles.text}>📡 Sem conexão - Dados em cache</Text>
    </View>
  );
}
const styles = StyleSheet.create({ banner: { backgroundColor: 'orange', padding: 10, alignItems: 'center' }, text: { color: '#fff', fontWeight: 'bold' } });""",

    r"components\common\EcoDropLogo.tsx": """import { View, Text, StyleSheet } from 'react-native';
import { theme } from '@/constants/theme';

export function EcoDropLogo({ size = 'md' }: any) {
  return <Text style={[styles.logo, { fontSize: size === 'lg' ? 40 : 24 }]}>EcoDrop</Text>;
}
const styles = StyleSheet.create({ logo: { fontFamily: theme.fonts.display, color: theme.colors.g1, fontWeight: 'bold' } });"""
}

for rel_path, content in files.items():
    full_path = os.path.join(base_dir, rel_path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, "w", encoding="utf-8") as f:
        f.write(content)

print("All files generated successfully.")
