import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "../screens/LoginScreen";
import HomeScreen from "../screens/HomeScreen";
import ViewScaffoldsScreen from "../screens/ViewScaffoldsScreen";
import ScaffoldDetailsScreen from "../screens/ScaffoldDetailsScreen";
import CreateScaffoldScreen from "../screens/CreateScaffoldScreen";
import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false, // we use custom headers
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="ViewScaffolds" component={ViewScaffoldsScreen} />
        <Stack.Screen name="ScaffoldDetails" component={ScaffoldDetailsScreen} />
        <Stack.Screen name="CreateScaffold" component={CreateScaffoldScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
