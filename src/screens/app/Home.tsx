import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Image,
} from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS } from '../../theme';
import WorkoutCard from '../../components/WorkoutCard';

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

export default function Home({ navigation }: any) {
  const { user, logout } = useAuth();
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());
  const [search, setSearch] = useState('');

  // Mock de treinos agendados para visualização do design
  const scheduledWorkouts = [
    {
      id: '1',
      title: 'Treino A — Peito e Tríceps',
      description: '4 exercícios · 45 min',
      level: 'INICIANTE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9ENuoqgRS_W3N17-U4PHFTlW2rrhMjWob8y5ivgSEwS6csAEH3ddCxcHEPjjRcgPLvF4JXXG1_w58M-UWJAJ62aZoUrUEDJ8ac1Vi3Yhos2cvT033rjK0-S_iFcpCzGVonkQYjKOMoCO5KS1ILEewKe9WjZ1HwAvmJITmRDdzdmgMzHgfAFwbqn-i_QWrpHT-a8wBYAeq-OsH2HBDOd-pb4LAtssJJHuVi8oMQ_-ZRve1sQetxKMn4rnw0teudBKSYjgoqpCCCDGR'
    },
    {
      id: '2',
      title: 'Treino B — Costas e Bíceps',
      description: '4 exercícios · 45 min',
      level: 'INICIANTE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCK7u21I4SseFpaQc6dg6A5NxKYJO6Qn4xDFTOjUnamTFVZc-nIpaJWllPhbVRWkLYQHTTJ_K_vEsZyMAw3vu8EbcSsM9P4CjYkK12MtpRpBx6DG-SrTTa7XbVhcuPYL93i8R1la2JWQfX-G0icGVXOwjo6-_wp04HyEFxS7xB-1i1flUUWzQ_OtdhS-cXdRQup6mCqdMGiCwCGQPjSCjYAbI1byGOJVE7u2SB3RyZ4h02hWbatF_Rnuo0RgfAmQny2lz5zosDovdni'
    }
  ];

  const renderDayTab = (day: string, index: number) => {
    const isActive = selectedDay === index;
    return (
      <TouchableOpacity
        key={day}
        onPress={() => setSelectedDay(index)}
        style={[styles.dayTab, isActive && styles.dayTabActive]}
      >
        <Text style={[styles.dayTabText, isActive && styles.dayTabTextActive]}>
          {day}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'LB'}
            </Text>
          </View>
          <View style={styles.userText}>
            <Text style={styles.userName}>{user?.name || 'Lucas Begnini'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'lucas@begnini.com'}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutIcon}>logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* ── Tabs de Dias ── */}
        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
            {DAYS.map((day, index) => renderDayTab(day, index))}
          </ScrollView>
        </View>

        {/* ── Search ── */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>search</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Pesquise treino"
            placeholderTextColor="#6B7280"
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* ── Lista de Treinos ── */}
        <View style={styles.listContainer}>
          {scheduledWorkouts.length > 0 ? (
            scheduledWorkouts.map((item) => (
              <WorkoutCard
                key={item.id}
                title={item.title}
                description={item.description}
                level={item.level}
                image={item.image}
                onPress={() => navigation.navigate('WorkoutExecution', { workoutId: item.id })}
              />
            ))
          ) : (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>smart_toy</Text>
              </View>
              <Text style={styles.emptyTitle}>Nenhum treino para hoje</Text>
              <View style={styles.emptyActions}>
                <TouchableOpacity
                  style={styles.aiButton}
                  onPress={() => navigation.navigate('AIPlanner')}
                >
                  <Text style={styles.aiButtonText}>Gerar com IA</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.templatesButton}
                  onPress={() => navigation.navigate('Templates')}
                >
                  <Text style={styles.templatesButtonText}>Ver Templates</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* ── Bottom Nav ── */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>fitness_center</Text>
          <Text style={styles.navText}>Treinos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.navItem, styles.navItemActive]}>
          <Text style={[styles.navIcon, styles.navIconActive]}>home</Text>
          <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>person</Text>
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Text style={styles.navIcon}>water_drop</Text>
          <Text style={styles.navText}>Hidratação</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111111',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 24,
    backgroundColor: '#111111',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5A623',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  userText: {
    gap: 0,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  userEmail: {
    fontSize: 13,
    color: '#6B7280',
  },
  logoutButton: {
    padding: 4,
  },
  logoutIcon: {
    fontSize: 24,
    color: '#EF4444',
    fontFamily: Platform.OS === 'ios' ? 'Material Icons' : 'material-symbols-outlined',
  },
  content: {
    paddingBottom: 120,
  },
  tabsContainer: {
    marginBottom: 24,
  },
  tabsScroll: {
    paddingHorizontal: 24,
    gap: 8,
  },
  dayTab: {
    backgroundColor: '#1E1E1E',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    minWidth: 64,
    alignItems: 'center',
  },
  dayTabActive: {
    backgroundColor: '#F5A623',
  },
  dayTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  dayTabTextActive: {
    color: '#111111',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    marginHorizontal: 24,
    borderRadius: 10,
    paddingHorizontal: 16,
    marginBottom: 24,
    height: 48,
  },
  searchIcon: {
    fontSize: 20,
    color: '#6B7280',
    marginRight: 12,
    fontFamily: Platform.OS === 'ios' ? 'Material Icons' : 'material-symbols-outlined',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },
  listContainer: {
    paddingHorizontal: 24,
    gap: 16,
  },
  emptyState: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#2A2A2A',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  emptyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E1E1E',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyIcon: {
    fontSize: 30,
    color: '#F5A623',
    fontFamily: Platform.OS === 'ios' ? 'Material Icons' : 'material-symbols-outlined',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  emptyActions: {
    width: '100%',
    gap: 12,
  },
  aiButton: {
    width: '100%',
    height: 48,
    backgroundColor: '#F5A623',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiButtonText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '700',
  },
  templatesButton: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#F5A623',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  templatesButtonText: {
    color: '#F5A623',
    fontSize: 14,
    fontWeight: '700',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(17, 17, 17, 0.95)',
    borderTopWidth: 1,
    borderTopColor: '#2A2A2A',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 32,
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
  },
  navItemActive: {
    //
  },
  navIcon: {
    fontSize: 24,
    color: '#6B7280',
    fontFamily: Platform.OS === 'ios' ? 'Material Icons' : 'material-symbols-outlined',
  },
  navIconActive: {
    color: '#F5A623',
    fontWeight: '700',
  },
  navText: {
    fontSize: 10,
    fontWeight: '500',
    color: '#6B7280',
  },
  navTextActive: {
    color: '#F5A623',
    fontWeight: '700',
  },
});
