import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../contexts/AuthContext';
import Login from '../screens/auth/Login';
import Register from '../screens/auth/Register';
import Home from '../screens/app/Home';
import Templates from '../screens/app/Templates';
import WorkoutExecution from '../screens/app/WorkoutExecution';
import PostWorkoutFeedback from '../screens/app/PostWorkoutFeedback';
import AIPlanner from '../screens/app/AIPlanner';
import AIPlanReview from '../screens/app/AIPlanReview';
import Schedule from '../screens/app/Schedule';
import Progress from '../screens/app/Progress';
import Hydration from '../screens/app/Hydration';
import Anthropometry from '../screens/app/Anthropometry';
import MeasureChart from '../screens/app/MeasureChart';
import Profile from '../screens/app/Profile';
import Upgrade from '../screens/app/Upgrade';
import { View, ActivityIndicator } from 'react-native';
import { COLORS } from '../theme';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg_primary, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.yellow} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Register" component={Register} />
        </>
      ) : (
        <>
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Templates" component={Templates} />
          <Stack.Screen name="WorkoutExecution" component={WorkoutExecution} />
          <Stack.Screen name="PostWorkoutFeedback" component={PostWorkoutFeedback} options={{ presentation: 'transparentModal' }} />
          <Stack.Screen name="AIPlanner" component={AIPlanner} />
          <Stack.Screen name="AIPlanReview" component={AIPlanReview} />
          <Stack.Screen name="Schedule" component={Schedule} />
          <Stack.Screen name="Progress" component={Progress} />
          <Stack.Screen name="Hydration" component={Hydration} />
          <Stack.Screen name="Anthropometry" component={Anthropometry} />
          <Stack.Screen name="MeasureChart" component={MeasureChart} />
          <Stack.Screen name="Profile" component={Profile} />
          <Stack.Screen name="Upgrade" component={Upgrade} />
        </>
      )}
    </Stack.Navigator>
  );
}
