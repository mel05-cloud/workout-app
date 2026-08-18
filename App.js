import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { registerRootComponent } from 'expo';
import { StatusBar } from 'expo-status-bar';

import WorkoutDetailsScreen from './screens/WorkoutDetailsScreen';
import WorkoutListScreen from './screens/WorkoutListScreen';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#FFFFFF' },
          headerTintColor: '#1C1C1E',
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen 
          name="WorkoutList" 
          component={WorkoutListScreen} 
          options={{ title: 'Pump House' }} 
        />
        <Stack.Screen 
          name="WorkoutDetails" 
          component={WorkoutDetailsScreen} 
          options={{ title: 'Workout Details' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default registerRootComponent(App);