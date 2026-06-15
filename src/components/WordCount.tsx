import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface WordCountProps {
  words: number;
  chars: number;
}

export default function WordCount({ words, chars }: WordCountProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{words} palabras · {chars} caracteres</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    backgroundColor: '#f5f5f4',
    borderRadius: 8,
    alignItems: 'center',
  },
  text: {
    fontSize: 12,
    color: '#78716c',
  },
});
