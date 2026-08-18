import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function WorkoutDetailsScreen({ route }) {
  const { workout } = route.params;
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: workout.image }} style={styles.bannerImage} />

        <View style={styles.infoSection}>
          <Text style={styles.category}>{workout.category}</Text>
          <Text style={styles.title}>{workout.title}</Text>

          {/* Highlights Row */}
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Ionicons name="time" size={20} color="#FF4F6E" />
              <Text style={styles.statValue}>{workout.duration}</Text>
              <Text style={styles.statLabel}>Duration</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="flame" size={20} color="#FF4F6E" />
              <Text style={styles.statValue}>{workout.calories}</Text>
              <Text style={styles.statLabel}>Calories</Text>
            </View>

            <View style={styles.statCard}>
              <Ionicons name="speedometer" size={20} color="#FF4F6E" />
              <Text style={styles.statValue}>{workout.level}</Text>
              <Text style={styles.statLabel}>Level</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.sectionHeader}>Description</Text>
          <Text style={styles.descriptionText}>{workout.description}</Text>
        </View>
      </ScrollView>

      {/* State Toggle Action Button */}
      <View style={styles.footerContainer}>
        <TouchableOpacity
          style={[styles.actionButton, isCompleted && styles.completedButton]}
          onPress={() => setIsCompleted(!isCompleted)}
          activeOpacity={0.8}
        >
          <Ionicons 
            name={isCompleted ? "checkmark-circle" : "play-circle"} 
            size={22} 
            color="#FFFFFF" 
            style={{ marginRight: 8 }} 
          />
          <Text style={styles.actionButtonText}>
            {isCompleted ? 'Completed' : 'Start Workout'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  bannerImage: {
    width: '100%',
    height: 260,
    backgroundColor: '#E5E5EA',
  },
  infoSection: {
    padding: 20,
  },
  category: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF4F6E',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1C1C1E',
    marginVertical: 6,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 18,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F8F9FB',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1C1C1E',
    marginTop: 6,
  },
  statLabel: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 2,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C1E',
    marginTop: 10,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#636366',
  },
  footerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F2F2F7',
  },
  actionButton: {
    backgroundColor: '#FF4F6E',
    height: 54,
    borderRadius: 27,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedButton: {
    backgroundColor: '#34C759',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});