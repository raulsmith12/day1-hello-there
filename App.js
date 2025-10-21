import React from 'react';
import QuoteCard from './QuoteCard';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.heading}>Hello React Native 👋</Text>
      <QuoteCard quote="The best way to learn is to build." author="Anonymous" />
      <Text style={styles.text}>
        Welcome to Day 1 of your React Native learning roadmap.
      </Text>
      <Text style={styles.text}>
        Learning React Native is a journey, and you're off to a great start!
      </Text>
      <Text style={styles.text}>
        This app is running directly on your Android device using Expo!
      </Text>
      <View style={styles.footer}>
        <Text style={styles.footerText}>Built by [Your Name]</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2b2b52',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  heading: {
    fontSize: 34,
    color: '#00FFFF',
    fontWeight: 'bold',
    marginBottom: 15,
  },
  text: {
    color: '#EEE',
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 5,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#1e1e1e',
    paddingVertical: 10,
    alignItems: 'center',
  },
  footerText: {
    color: '#ccc',
    fontSize: 14,
  },
});
