import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

interface TagChipProps {
  label: string;
  isActive?: boolean;
  onPress: () => void;
  style?: ViewStyle;
}

export default function TagChip({ label, isActive = false, onPress, style }: TagChipProps) {
  return (
    <TouchableOpacity
      style={[styles.chip, isActive && styles.chipActive, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, isActive && styles.textActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f5f5f4',
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: '#f59e0b',
  },
  text: {
    fontSize: 13,
    fontWeight: '600',
    color: '#57534e',
  },
  textActive: {
    color: '#ffffff',
  },
});
