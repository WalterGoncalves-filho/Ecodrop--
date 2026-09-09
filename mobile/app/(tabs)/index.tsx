import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { theme } from '@/constants/theme';
import { VoucherCard } from '@/components/ui/VoucherCard';
import { LevelBar } from '@/components/ui/LevelBar';
import { MissionCard } from '@/components/ui/MissionCard';
import { useAuthStore } from '@/stores/authStore';
import { useUserStore } from '@/stores/userStore';
import { getLevelName } from '@/constants/levels';

export default function Home() {
  const { user } = useAuthStore();
  const { saldo, nivel, xp_total, missions, fetchSaldo, fetchStats, fetchMissions } = useUserStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const loadData = async () => {
    await Promise.all([
      fetchSaldo(),
      fetchStats(),
      fetchMissions(),
    ]);
  };

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const nomeUsuario = user?.nome || 'Reciclador';
  const nomeNivel = getLevelName(nivel);

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.gv]} />}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.header}>Olá, {nomeUsuario} 👋</Text>
          <Text style={styles.subheader}>Sua floresta agradece!</Text>
        </View>
      </View>

      <VoucherCard saldo={saldo} nivel={nivel} nomeNivel={nomeNivel} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Seu Progresso</Text>
        <LevelBar nivel={nivel} xpTotal={xp_total} />
      </View>

      {missions && missions.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Missões Ativas</Text>
          {missions.map((mission) => (
            <MissionCard key={mission.id} mission={mission} />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg },
  content: { padding: 20, paddingTop: 50, paddingBottom: 100 },
  headerRow: { marginBottom: 10 },
  header: { fontSize: 24, fontFamily: theme.fonts.display, color: theme.colors.g1 },
  subheader: { color: theme.colors.cinza },
  section: { marginTop: 20 },
  sectionTitle: { 
    fontSize: 16, 
    fontFamily: theme.fonts.body, 
    fontWeight: 'bold', 
    color: theme.colors.g1, 
    marginBottom: 10 
  },
});
