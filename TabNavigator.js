// TabNavigator.js
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Image, StyleSheet } from 'react-native';
import Home from './src/Components/Home/Home'
import Horoscope from './src/Components/Horoscope/Horoscope'
import Astrologers from './src/Components/Astrologers/Astrologers'
import Bookings from './src/Components/Bookings/Bookings'
import Wallet from './src/Components/Wallet/Wallet'

const Tab = createBottomTabNavigator();

// Icon component to avoid inline styles and nested components
const TabIcon = ({ source, focused }) => (
  <Image
    source={source}
    style={[
      styles.tabIcon,
      focused ? styles.tabIconFocused : styles.tabIconUnfocused,
    ]}
  />
);

export function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#6B46C1', // Purple color for active tab
        tabBarInactiveTintColor: '#9CA3AF', // Gray color for inactive tab
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 1,
          borderTopColor: '#E5E7EB',
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: 0.1,
          shadowRadius: 3,
          elevation: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={Home} 
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              source={require('./src/Components/img/home.png')} 
              focused={focused} 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Horoscope" 
        component={Horoscope}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              source={require('./src/Components/img/horoscope.png')} 
              focused={focused} 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Astrologers" 
        component={Astrologers}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              source={require('./src/Components/img/astrologers.png')} 
              focused={focused} 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Bookings" 
        component={Bookings}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              source={require('./src/Components/img/bookings.png')} 
              focused={focused} 
            />
          ),
        }}
      />
      <Tab.Screen 
        name="Wallet" 
        component={Wallet}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon 
              source={require('./src/Components/img/wallet.png')} 
              focused={focused} 
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    width: 24,
    height: 24,
  },
  tabIconFocused: {
    tintColor: '#6B46C1',
  },
  tabIconUnfocused: {
    tintColor: '#9CA3AF',
  },
});
