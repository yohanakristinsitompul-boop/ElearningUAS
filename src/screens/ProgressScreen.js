import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';

import Colors from '../constants/colors';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { loadData, saveData } from '../services/storage';

export default function ProgressScreen() {
  const [course, setCourse] = useState('');
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const data = await loadData('progress');

    if (data) {
      setProgress(data);
    }

    setLoading(false);
  };

  const saveProgress = async () => {
    if (!course.trim()) {
      Alert.alert('Validasi', 'Nama mata kuliah tidak boleh kosong.');
      return;
    }

    const newData = [
      ...progress,
      {
        id: Date.now().toString(),
        course,
      },
    ];

    setProgress(newData);
    await saveData('progress', newData);
    setCourse('');
  };

  const deleteProgress = (id) => {
    Alert.alert(
      'Hapus Progress',
      'Apakah Anda yakin ingin menghapus data ini?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            const newData = progress.filter(
              (item) => item.id !== id
            );

            setProgress(newData);
            await saveData('progress', newData);
          },
        },
      ]
    );
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Progress Belajar</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Mata Kuliah"
        value={course}
        onChangeText={setCourse}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={saveProgress}
      >
        <Text style={styles.buttonText}>Simpan</Text>
      </TouchableOpacity>

      {progress.length === 0 ? (
        <EmptyState message="Belum ada progress." />
      ) : (
        <FlatList
          data={progress}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.course}>
                {item.course}
              </Text>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteProgress(item.id)}
              >
                <Text style={styles.deleteText}>
                  Hapus
                </Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F8FB',
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
  },

  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 3,
  },

  course: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  deleteButton: {
    alignSelf: 'flex-end',
    backgroundColor: '#D32F2F',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});