import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import SixMonthCourses from './src/screens/SixMonthCourses';
import SixWeekCourses from './src/screens/SixWeekCourses';
import CalculateFees from '../src/screens/CalculateFees';
import Contact from './src/screens/Contact';

const Stack = createNativeStackNavigator();

const COLORS = {
  secondary: '#ffffff',
  accent: '#000000',
};

export default function App() {
  return (
	<NavigationContainer>
	  <Stack.Navigator
		screenOptions={{
		  headerStyle: { backgroundColor: COLORS.secondary },
		  headerTintColor: COLORS.accent,
		  headerTitleStyle: { fontWeight: 'bold' },
		}}
	  >
		<Stack.Screen name="Home" component={HomeScreen} />
		<Stack.Screen name="SixMonthCourses" component={SixMonthCourses} options={{ title: '6-Month Courses' }} />
		<Stack.Screen name="SixWeekCourses" component={SixWeekCourses} options={{ title: '6-Week Courses' }} />
		<Stack.Screen name="CalculateFees" component={CalculateFees} options={{ title: 'Calculate Fees' }} />
		<Stack.Screen name="Contact" component={Contact} />
	  </Stack.Navigator>
	</NavigationContainer>
  );
}