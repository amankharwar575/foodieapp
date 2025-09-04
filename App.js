import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar, Text } from 'react-native';

// Import Context Provider
import { AppProvider } from './src/context/AppContext';

// Import Components
import Home from './src/components/Home';
import List from './src/components/List';
import Details from './src/components/Details';
import Profile from './src/components/Profile';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Home Stack Navigator
const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FF6B35',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="HomeMain" 
        component={Home} 
        options={{ 
          title: 'FoodieApp',
          headerShown: false // Custom header in Home component
        }} 
      />
    </Stack.Navigator>
  );
};

// List Stack Navigator
const ListStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FF6B35',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ListMain" 
        component={List} 
        options={{ 
          title: 'Dishes',
          headerShown: false // Custom header in List component
        }} 
      />
      <Stack.Screen 
        name="Details" 
        component={Details} 
        options={{ 
          title: 'Dish Details',
          headerShown: false // Custom header in Details component
        }} 
      />
    </Stack.Navigator>
  );
};

// Profile Stack Navigator
const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FF6B35',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="ProfileMain" 
        component={Profile} 
        options={{ 
          title: 'Profile',
          headerShown: false // Custom header in Profile component
        }} 
      />
    </Stack.Navigator>
  );
};

// Main Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E0E0E0',
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#FF6B35',
        tabBarInactiveTintColor: '#999999',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <HomeIcon focused={focused} />
          ),
        }}
      />
      <Tab.Screen 
        name="List" 
        component={ListStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <ListIcon focused={focused} />
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <ProfileIcon focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// Simple icon components (using React Native Text instead of react-native-vector-icons for simplicity)

const HomeIcon = ({ focused }) => (
  <Text style={{ 
    fontSize: 24, 
    color: focused ? '#FF6B35' : '#999999' 
  }}>
    🏠
  </Text>
);

const ListIcon = ({ focused }) => (
  <Text style={{ 
    fontSize: 24, 
    color: focused ? '#FF6B35' : '#999999' 
  }}>
    📋
  </Text>
);

const ProfileIcon = ({ focused }) => (
  <Text style={{ 
    fontSize: 24, 
    color: focused ? '#FF6B35' : '#999999' 
  }}>
    👤
  </Text>
);

// Main App Component
const App = () => {
  return (
    <AppProvider>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </AppProvider>
  );
};

export default App;
