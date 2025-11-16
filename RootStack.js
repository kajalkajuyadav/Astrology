// RootNavigator.js
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { HomeTabs } from './TabNavigator'; // Import the Tab Navigator
import LeaveApply from '././src/Components/Bookings/LeaveApply'
const Stack = createNativeStackNavigator();

export default function RootStack() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomeTabs">
        {/* 
          Main tab navigator - contains all the main screens
          Header is hidden as tabs provide the navigation
        */}
        <Stack.Screen
          name="HomeTabs"
          component={HomeTabs}
          options={{ headerShown: false }}
        />
         <Stack.Screen
          name="LeaveApply"
          component={LeaveApply}
          options={{ headerShown: false }}
        />
        {/* 
          Add additional stack screens here if you need screens that
          should cover the entire screen (including tab bar)
          For example: Profile, Settings, Detail screens, etc.
        */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
