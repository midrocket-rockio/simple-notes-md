import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TextInput } from 'react-native';
import { NoteService } from '@/src/services/note-service';
import AppButton from '@/src/components/AppButton';

export default function SettingsScreen() {
  const [enableMarkdown, setEnableMarkdown] = useState(true);
  const [enableWordCount, setEnableWordCount] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const handleSave = () => {
    NoteService.updateSettings({ enableMarkdown, enableWordCount, enableDarkMode: darkMode });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Configuración</Text>
        <Text style={styles.subtitle}>Personaliza tus notas</Text>
      </View>

      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Soporte Markdown</Text>
          <Switch value={enableMarkdown} onValueChange={setEnableMarkdown} trackColor={{ false: '#d6d3d1', true: '#f59e0b' }} thumbColor={enableMarkdown ? '#f59e0b' : '#a8a29e'} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Contador de palabras</Text>
          <Switch value={enableWordCount} onValueChange={setEnableWordCount} trackColor={{ false: '#d6d3d1', true: '#f59e0b' }} thumbColor={enableWordCount ? '#f59e0b' : '#a8a29e'} />
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>Modo oscuro</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} trackColor={{ false: '#d6d3d1', true: '#f59e0b' }} thumbColor={darkMode ? '#f59e0b' : '#a8a29e'} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acerca de</Text>
        <Text style={styles.aboutText}>Simple Notes con Markdown v1.0.0</Text>
        <Text style={styles.aboutText}>Hecho con ❤️ por Midrocket</Text>
      </View>

      <AppButton title="Guardar" onPress={handleSave} style={styles.saveBtn} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fafaf9' },
  header: { padding: 20, paddingTop: 16 },
  title: { fontSize: 32, fontWeight: '800', color: '#1c1917' },
  subtitle: { fontSize: 15, color: '#78716c', marginTop: 2 },
  section: { marginHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1c1917', marginBottom: 12 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 },
  switchLabel: { fontSize: 16, color: '#44403c' },
  aboutText: { fontSize: 14, color: '#78716c', marginBottom: 4 },
  saveBtn: { marginHorizontal: 20, marginBottom: 12 },
});
