import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'PlantPal 🌱',
            headerStyle: { backgroundColor: '#EFF5F0' },
            headerTintColor: '#123F3D',
          }}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={({ route }) => ({
            title: route?.params?.item?.name ?? 'Plant Details',
            headerStyle: { backgroundColor: '#EFF5F0' },
            headerTintColor: '#123F3D',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}