import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, FlatList, Dimensions, Alert } from 'react-native';
import { Search, Plus, ChevronDown, Dumbbell } from 'lucide-react-native';
import { COLORS, TYPOGRAPHY, COMPONENTS } from '../../theme';
import WorkoutCard from '../../components/WorkoutCard';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 64) / 2; // 2 colunas no mobile

export default function Templates({ navigation }: any) {
  const [search, setSearch] = useState('');
  const [level, setLevel] = useState('Todos');
  const [goal, setGoal] = useState('Todos');

  // Mock de templates
  const templates = [
    { id: '1', title: 'Hipertrofia A', description: 'Peito e Tríceps', level: 'INICIANTE', goal: 'HYPERTROPHY' },
    { id: '2', title: 'Hipertrofia B', description: 'Costas e Bíceps', level: 'INICIANTE', goal: 'HYPERTROPHY' },
    { id: '3', title: 'Força Bruta', description: 'Full Body', level: 'AVANÇADO', goal: 'STRENGTH' },
    { id: '4', title: 'Queima Total', description: 'HIIT e Cardio', level: 'INTERMEDIÁRIO', goal: 'FAT_LOSS' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <View style={styles.logoContainer}>
            <Dumbbell size={16} color={COLORS.bg_primary} strokeWidth={3} />
          </View>
          <Text style={styles.title}>Treinos</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('AIPlanner')}
        >
          <Plus size={24} color={COLORS.bg_primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Search size={18} color={COLORS.text_muted} style={styles.searchIcon} />
        <TextInput 
          style={styles.searchInput}
          placeholder="Pesquise treino"
          placeholderTextColor={COLORS.text_muted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.filtersContainer}>
        <TouchableOpacity style={styles.filterDropdown}>
          <Text style={styles.filterText}>Nível: {level}</Text>
          <ChevronDown size={16} color={COLORS.text_muted} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.filterDropdown}>
          <Text style={styles.filterText}>Objetivo: {goal}</Text>
          <ChevronDown size={16} color={COLORS.text_muted} />
        </TouchableOpacity>
      </View>

      <FlatList 
        data={templates}
        numColumns={2}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <View style={{ width: CARD_WIDTH }}>
            <WorkoutCard 
              title={item.title}
              description={item.description}
              level={item.level}
              onPress={() => {
                Alert.alert('Detalhes', `Template: ${item.title}\n\nAdicionar ao cronograma?`, [
                  { text: 'Cancelar', style: 'cancel' },
                  { text: 'Adicionar', onPress: () => navigation.navigate('Home') }
                ]);
              }}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg_primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...TYPOGRAPHY.h1,
    fontSize: 24,
    fontWeight: '800',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bg_primary,
    marginHorizontal: 24,
    borderRadius: 8,
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: COLORS.text_header,
    fontSize: 14,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 12,
    marginBottom: 24,
  },
  filterDropdown: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bg_elevated,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text_body,
    fontSize: 12,
    fontWeight: '600',
  },
  grid: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
});
