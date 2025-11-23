import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import das telas principais
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import PetDetailsScreen from './screens/PetDetailsScreen';
import AddPetScreen from './screens/AddPetScreen';
import VaccinesScreen from './screens/VaccinesScreen';
import ConsultationsScreen from './screens/ConsultationsScreen';
import RegisterScreen from './screens/RegisterScreen';

// ⚠️ IMPORTAR as novas telas criadas:
import AddVaccineScreen from './screens/AddVaccineScreen';
import AddConsultationScreen from './screens/AddConsultationScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navegação inferior
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Pets') iconName = 'paw';
          else if (route.name === 'Vaccines') iconName = 'medkit';
          else if (route.name === 'Consultations') iconName = 'calendar';
          else if (route.name === 'Contact') iconName = 'chatbubbles';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#FF8C42',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Pets" component={DashboardScreen} options={{ title: 'Meus Pets' }} />
      <Tab.Screen name="Vaccines" component={VaccinesScreen} options={{ title: 'Vacinas' }} />
      <Tab.Screen name="Consultations" component={ConsultationsScreen} options={{ title: 'Consultas' }} />
      <Tab.Screen name="Contact" component={RegisterScreen} options={{ title: 'Contato' }} />
    </Tab.Navigator>
  );
}

// Navegação principal
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Telas principais */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="HomeTabs" component={Tabs} />
        <Stack.Screen name="PetDetails" component={PetDetailsScreen} />
        <Stack.Screen name="AddPet" component={AddPetScreen} />

        {/* Telas novas */}
        <Stack.Screen name="AddVaccine" component={AddVaccineScreen} />
        <Stack.Screen name="AddConsultation" component={AddConsultationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
