import { View, Image, StyleSheet, StatusBar, AppState, Linking, } from "react-native";
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { navigationRef, replace } from './navigationRef';

import { MovieProvider } from "./src/context/MovieContext";

import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddMovieScreen from './src/screens/AddMovieScreen';
import MovieDetailsScreen from './src/screens/MovieDetailsScreen';
import MovieApiDetailsScreen from './src/screens/MovieApiDetailsScreen';
import MovieNewsScreen from './src/screens/MovieNewsScreen';
import FavoritesScreen from './src/screens/FavoritesScreen';
import StatisticsScreen from './src/screens/StatisticsScreen';
import SettingsScreen from "./src/screens/SettingsScreen";
// import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const home = require("./assets/tab/home.png");
const news = require("./assets/tab/news.png");
const favorites = require("./assets/tab/favorites.png");
const stats = require("./assets/tab/stats.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let icon;
          let iconColor = focused ? '#ff6868ff' : '#f1f1f1ff'; 

          if (route.name === 'HomeTab') {
            icon = home;
          } else if (route.name === 'MovieNews') {
            icon = news;
          } else if (route.name === 'Favorites') {
            icon = favorites;
          } else if (route.name === 'Statistics') {
            icon = stats;
          } else if (route.name === 'Settings') {
            icon = settings;
          }

          return (
            <View style={styles.iconWrapper}>
                <Image source={icon} style={[styles.icon, { tintColor: iconColor }]} />
            </View>
          ); 
        },
        tabBarActiveTintColor: '#ffffffff', 
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarShowLabel: true,
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false, tabBarShowLabel: false, tabBarLabel: 'Home', }} />
      <Tab.Screen name="MovieNews" component={MovieNewsScreen} options={{ headerShown: false, tabBarShowLabel: false, tabBarLabel: 'News',}} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ headerShown: false, tabBarShowLabel: false, tabBarLabel: 'Favorites', }} />
      <Tab.Screen name="Statistics" component={StatisticsScreen} options={{ headerShown: false, tabBarShowLabel: false, tabBarLabel: 'Stats', }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false, tabBarShowLabel: false, tabBarLabel: 'Stats', }} />
    </Tab.Navigator>
  );
};

export default function App() {

  useEffect(() => {
    const handleDeepLink = (url) => {
      if (!url || globalThis.__deeplinkRedirected) return;
  
      globalThis.__deeplinkRedirected = true;
      replace('Preview');
    };
  
    Linking.getInitialURL().then(handleDeepLink);
  
    const subscription = Linking.addEventListener('url', ({ url }) => {
      handleDeepLink(url);
    });
  
    return () => subscription.remove();
  }, []);

  return (
    <MovieProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar 
              barStyle="light-content" 
              backgroundColor="transparent" 
              translucent 
            />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="AddMovie" component={AddMovieScreen} options={{ headerShown: false }} />
          <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ headerShown: false }} />
          <Stack.Screen name="MovieApiDetails" component={MovieApiDetailsScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </MovieProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#00076ce5", 
    position: "absolute",
    height: 70,
  },
  iconWrapper: {
    marginTop: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
    marginBottom: 20,
    height: 30,
    width: 30,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});
