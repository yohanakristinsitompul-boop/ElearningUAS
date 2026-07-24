import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';

import ItemCard from '../components/ItemCard';
import EmptyState from '../components/EmptyState';

const courses = [
  {
    id: '1',
    nama: 'Pemrograman Mobile',
    jadwal: 'Senin 08.00',
    deskripsi: 'Belajar React Native dan Expo.',
  },
  {
    id: '2',
    nama: 'Machine Learning',
    jadwal: 'Selasa 10.00',
    deskripsi: 'Belajar algoritma AI.',
  },
  {
    id: '3',
    nama: 'Data Mining',
    jadwal: 'Rabu 13.00',
    deskripsi: 'Belajar teknik data mining.',
  },
  {
    id: '4',
    nama: 'Manajemen Proyek',
    jadwal: 'Kamis 09.00',
    deskripsi: 'Belajar manajemen proyek TI.',
  },
];

export default function CourseScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemCard
            item={item}
            onPress={() =>
              navigation.navigate('Detail', {
                course: item,
              })
            }
          />
        )}
        ListEmptyComponent={
          <EmptyState message="Belum ada mata kuliah." />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
});