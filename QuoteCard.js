import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function QuoteCard({ quote, author }) {
  return (
    <View style={styles.card}>
      <Text style={styles.quote}>"{quote}"</Text>
      <Text style={styles.author}>– {author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },
  quote: {
    color: '#FFF',
    fontSize: 18,
    fontStyle: 'italic',
  },
  author: {
    color: '#AAA',
    fontSize: 14,
    textAlign: 'right',
    marginTop: 10,
  },
});
