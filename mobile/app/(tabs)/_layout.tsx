import { Tabs } from 'expo-router';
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
}
