import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import { useNoteStore } from '@/src/stores/note-store';
import { Note } from '@/src/types/note';

export default function HomeScreen() {
  const { notes, deleteNote, searchQuery, setSearchQuery } = useNoteStore();
  const [showSearch, setShowSearch] = React.useState(false);

  const filtered = searchQuery
    ? notes.filter(
        (n) =>
          n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          n.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : notes;

  const handleDelete = (note: Note) => {
    Alert.alert('Eliminar nota', `¿Eliminar "${note.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => deleteNote(note.id) },
    ]);
  };

  const renderItem = ({ item }: { item: Note }) => (
    <TouchableOpacity
      style={styles.noteCard}
      onPress={() => Alert.alert('Editor', 'Funcionalidad de edición próximamente')}
      onLongPress={() => handleDelete(item)}
    >
      <View style={styles.noteHeader}>
        <Text style={styles.noteTitle} numberOfLines={1}>
          {item.title || 'Sin título'}
        </Text>
        <Text style={styles.noteDate}>
          {new Date(item.updatedAt).toLocaleDateString('es-ES', {
            month: 'short',
            day: 'numeric',
          })}
        </Text>
      </View>
      <Text style={styles.notePreview} numberOfLines={2}>
        {item.content.replace(/[#*`_~\[\]]/g, '').substring(0, 80)}
      </Text>
      {item.category && (
        <View style={[styles.categoryBadge, styles[`badge-${item.category}`]]}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📝 Notas</Text>
        <Text style={styles.subtitle}>Markdown simple y rápido</Text>
      </View>

      {showSearch ? (
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar notas..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
        />
      ) : (
        <TouchableOpacity style={styles.searchBtn} onPress={() => setShowSearch(true)}>
          <Text style={styles.searchBtnText}>🔍 Buscar</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📄</Text>
            <Text style={styles.emptyText}>No hay notas aún</Text>
            <Text style={styles.emptySubtext}>
              Toca + para crear tu primera nota
            </Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => Alert.alert('Crear nota', 'Funcionalidad próximamente')}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { padding: 20, paddingTop: 16 },
  title: { fontSize: 32, fontWeight: '800', color: '#111827' },
  subtitle: { fontSize: 15, color: '#6b7280', marginTop: 2 },
  searchInput: {
    margin: 16,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  searchBtn: { marginHorizontal: 16, padding: 12, backgroundColor: '#fff', borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#e5e7eb' },
  searchBtnText: { fontSize: 15, color: '#059669', fontWeight: '600' },
  list: { padding: 16, gap: 10 },
  noteCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  noteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  noteTitle: { fontSize: 16, fontWeight: '600', color: '#111827', flex: 1, marginRight: 8 },
  noteDate: { fontSize: 12, color: '#9ca3af', whiteSpace: 'nowrap' },
  notePreview: { fontSize: 14, color: '#6b7280', lineHeight: 20 },
  categoryBadge: { marginTop: 8, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  badge-personal: { backgroundColor: '#dbeafe' },
  badge-trabajo: { backgroundColor: '#fef3c7' },
  badge-ideas: { backgroundColor: '#ede9fe' },
  badge-otro: { backgroundColor: '#f3f4f6' },
  categoryText: { fontSize: 11, fontWeight: '600', color: '#374151' },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyIcon: { fontSize: 48 },
  emptyText: { fontSize: 18, fontWeight: '600', color: '#374151', marginTop: 8 },
  emptySubtext: { fontSize: 14, color: '#9ca3af', marginTop: 4 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  fabText: { fontSize: 28, color: '#fff', fontWeight: '300' },
});
