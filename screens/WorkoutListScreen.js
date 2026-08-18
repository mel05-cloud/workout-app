import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import WorkoutCard from '../components/WorkoutCard';

const WORKOUTS = [
  {
    id: '1',
    title: 'Full Body HIIT',
    category: 'Cardio',
    duration: '25 min',
    calories: '320 kcal',
    level: 'Intermediate',
    description: 'High-intensity interval training designed to burn maximum fat and improve cardiovascular endurance.',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '2',
    title: 'Morning Yoga Flow',
    category: 'Flexibility',
    duration: '20 min',
    calories: '120 kcal',
    level: 'Beginner',
    description: 'A gentle full-body flow to wake up your muscles, enhance flexibility, and centre your mind.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '3',
    title: 'Dumbbell Upper Body',
    category: 'Strength',
    duration: '40 min',
    calories: '350 kcal',
    level: 'Advanced',
    description: 'Target your chest, shoulders, back, and arms with targeted dumbbell strength movements.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '4',
    title: 'Core & Abs Blast',
    category: 'Strength',
    duration: '15 min',
    calories: '180 kcal',
    level: 'Intermediate',
    description: 'Focused bodyweight exercises to build abdominal definition and strengthen your core.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '5',
    title: 'Lower Body Sculpt',
    category: 'Gym',
    duration: '35 min',
    calories: '300 kcal',
    level: 'Intermediate',
    description: 'A complete lower-body routine focusing on glutes, quadriceps, and hamstrings.',
    image: 'https://images.unsplash.com/photo-1434608519344-49d77a699e1d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: '6',
    title: 'Pilates Core Flow',
    category: 'Pilates',
    duration: '30 min',
    calories: '210 kcal',
    level: 'Beginner',
    description: 'Controlled low-impact movements designed for posture alignment and lean muscle tone.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=400&auto=format&fit=crop',
  },
];

export default function WorkoutListScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={WORKOUTS}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.greeting}>Ready to sweat?</Text>
            <Text style={styles.subHeading}>Explore Workouts</Text>
          </View>
        }
        renderItem={({ item }) => (
          <WorkoutCard
            item={item}
            onPress={() => navigation.navigate('WorkoutDetails', { workout: item })}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FB',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  header: {
    marginVertical: 16,
  },
  greeting: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  subHeading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1C1C1E',
    marginTop: 4,
  },
});