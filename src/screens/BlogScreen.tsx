import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BlogScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Blog Screen</Text>
      <Text>Welcome to the Blog Page!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
