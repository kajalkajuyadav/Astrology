// TabNavigator.js
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './src/Components/Home/Home'
import Horoscope from './src/Components/Horoscope/Horoscope'
import Astrologers from './src/Components/Astrologers/Astrologers'
import Bookings from './src/Components/Bookings/Bookings'
import Wallet from './src/Components/Wallet/Wallet'
const Tab = createBottomTabNavigator();

export function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, 
      }}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Horoscope" component={Horoscope} />
      <Tab.Screen name="Astrologers" component={Astrologers} />
      <Tab.Screen name="Bookings" component={Bookings} />
      <Tab.Screen name="Wallet" component={Wallet} />

    </Tab.Navigator>
  );
}