import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';

interface NoteCardProps {
  title: string;
  preview: string;
  date: string;
  isFavorite?: boolean;
  color?: string;
  onPress: () => void;
  onFavorite?: () => void;
}

export default function NoteCard({
  title,
  preview,
  date,
  isFavorite,
  color = '#ffffff',
  onPress,
  onFavorite,
}: NoteCardProps) {
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: color }]} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        {isFavorite && <Text style={styles.favIcon}>⭐</Text>}
      </View>
      <Text style={styles.preview} numberOfLines={2}>{preview}</Text>
      <Text style={styles.date}>{date}</Text>
      {onFavorite && (
        <TouchableOpacity style={styles.favBtn} onPress={onFavorite}>
          <Text style={styles.favBtnText}>{isFavorite ? '★' : '☆'}</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 17, fontWeight: '700', color: '#1c1917', flex: 1 },
  favIcon: { fontSize: 16 },
  preview: { fontSize: 14, color: '#78716c', marginTop: 6, lineHeight: 20 },
  date: { fontSize: 12, color: '#a8a29e', marginTop: 8 },
  favBtn: { position: 'absolute', top: 12, right: 12, padding: 4 },
  favBtnText: { fontSize: 18, color: '#f59e0b' },
});
