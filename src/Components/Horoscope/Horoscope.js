import { StyleSheet, Text, View } from "react-native";
import React from "react";

const Horoscope: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Horoscope</Text>
    </View>
  );
};

export default Horoscope;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});
