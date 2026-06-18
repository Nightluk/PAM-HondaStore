import { useState } from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar, Platform } from 'react-native';

import Telacadastro from './telas/Telacadastro';
import Telahome from './telas/Telahome';
import Teladescricao from './telas/Teladescricao';
import Telaendereco from './telas/Telaendereco';
import Telaconfirmacao from './telas/Telaconfirmacao';

const Stack = createNativeStackNavigator();

const Tema = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FF2D00',
    text: '#FF2D00',
  },
};

// or any files within the Snack
export default function App() {
  return (
    <NavigationContainer theme={Tema}>
      <Stack.Navigator
        initialRouteName="Telacadastro"
        screenOptions={{
          headerShown: true,
          headerStatusBarHeight:
            Platform.OS === 'android' ? StatusBar.currentHeight : undefined,
        }}>
        <Stack.Screen
          name="Telacadastro"
          component={Telacadastro}
          options={{ title: 'Cadastre-se' }}></Stack.Screen>
        <Stack.Screen
          name="Telahome"
          component={Telahome}
          options={{ title: 'Home' }}></Stack.Screen>
        <Stack.Screen
          name="Teladescricao"
          component={Teladescricao}
          options={{ title: 'Detalhes do Veículo' }}></Stack.Screen>
        <Stack.Screen
          name="Telaendereco"
          component={Telaendereco}
          options={{ title: 'Endereço de Entrega' }}></Stack.Screen>
        <Stack.Screen
          name="Telaconfirmacao"
          component={Telaconfirmacao}
          options={{ title: 'Confirmação' }}></Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
