import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NoteService } from '@/src/services/note-service';
import NoteCard from '@/src/components/NoteCard';
import { formatDate } from '@/src/utils/date-utils';

export default function FavoritesScreen() {
  const favorites = NoteService.getFavorites();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⭐ Favoritos</Text>
        <Text style={styles.subtitle}>{favorites.length} notas guardadas</Text>
      </View>

      {favorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>⭐</Text>
          <Text style={styles.emptyText}>No hay favoritos aún</Text>
          <Text style={styles.emptySubtext}>Marca notas como favoritas para verlas aquí</Text>
        </View>
      ) : (
        favorites.map((note) => (
          <NoteCard
            key={note.id}
            title={note.title}
            preview={note.content.substring(0, 80)}
            date={formatDate(note.updatedAt)}
            isFavorite
            color={note.color}
            onPress={() => {}}
          />
        ))
      )}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafaf9' },
  header: { padding: 20, paddingTop: 16 },
  title: { fontSize: 32, fontWeight: '800', color: '#1c1917' },
  subtitle: { fontSize: 15, color: '#78716c', marginTop: 2 },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyText: { fontSize: 20, fontWeight: '600', color: '#57534e' },
  emptySubtext: { fontSize: 14, color: '#a8a29e', marginTop: 4 },
});
