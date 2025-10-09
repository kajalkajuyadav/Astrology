// App.js
import React from 'react';
import { StatusBar } from 'react-native';
import RootStack from './RootStack';

export default function App() {
  return (
    <>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor="#FFFFFF" 
        translucent={false}
      />
      <RootStack />
    </>
  );
}
