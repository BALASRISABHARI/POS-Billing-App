import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import BillingScreen from '../screens/BillingScreen';
import BillingHistoryScreen from '../screens/BillingHistoryScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ReceiptPreviewScreen from '../screens/ReceiptPreviewScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{headerShown: true}}>
      <Tab.Screen name="Billing" component={BillingScreen} />
      <Tab.Screen name="History" component={BillingHistoryScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={TabNavigator} options={{headerShown: false}} />
      <Stack.Screen name="ReceiptPreview" component={ReceiptPreviewScreen} />
    </Stack.Navigator>
  );
}

export default AppNavigator;
