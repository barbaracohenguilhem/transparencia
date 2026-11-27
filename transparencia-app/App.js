import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './screens/HomeScreen';
import RGSolicitarScreen from './screens/RGSolicitarScreen';
import GastosScreen from './screens/GastosScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Transparência Fácil' }} />
        <Stack.Screen name="RG" component={RGSolicitarScreen} options={{ title: 'Solicitar 2ª via RG' }} />
        <Stack.Screen name="Gastos" component={GastosScreen} options={{ title: 'Gastos Municipais' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
