import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../theme';

interface WorkoutCardProps {
  title: string;
  description: string;
  level: string;
  image?: string;
  onPress?: () => void;
}

export default function WorkoutCard({ title, description, level, image, onPress }: WorkoutCardProps) {
  const defaultImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9ENuoqgRS_W3N17-U4PHFTlW2rrhMjWob8y5ivgSEwS6csAEH3ddCxcHEPjjRcgPLvF4JXXG1_w58M-UWJAJ62aZoUrUEDJ8ac1Vi3Yhos2cvT033rjK0-S_iFcpCzGVonkQYjKOMoCO5KS1ILEewKe9WjZ1HwAvmJITmRDdzdmgMzHgfAFwbqn-i_QWrpHT-a8wBYAeq-OsH2HBDOd-pb4LAtssJJHuVi8oMQ_-ZRve1sQetxKMn4rnw0teudBKSYjgoqpCCCDGR';

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <ImageBackground 
        source={{ uri: image || defaultImage }} 
        style={styles.image}
        imageStyle={styles.imageStyle}
      >
        <View style={styles.overlay}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{level.toUpperCase()}</Text>
          </View>
          
          <View style={styles.content}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#18181B',
    marginBottom: 16,
  },
  image: {
    flex: 1,
  },
  imageStyle: {
    opacity: 0.8,
    // Grayscale filter não é nativo no RN Image, mas o design pede
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // Simula o gradiente escuro do design
    padding: 16,
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-end',
    backgroundColor: '#F5A623',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#111111',
    fontSize: 10,
    fontWeight: '700',
  },
  content: {
    gap: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  description: {
    fontSize: 13,
    color: '#D1D5DB',
    fontWeight: '500',
  },
});
