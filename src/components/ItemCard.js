import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';

import Colors from '../constants/colors';

export default function ItemCard({
  item,
  onPress,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>
        📘 {item.nama}
      </Text>

      <Text style={styles.schedule}>
        🕒 {item.jadwal}
      </Text>

      <View style={styles.line} />

      <Text style={styles.detail}>
        Klik untuk melihat detail →
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',

    padding: 18,

    borderRadius: 15,

    marginBottom: 15,

    elevation: 4,
  },

  title: {
    fontSize: 20,

    fontWeight: 'bold',

    color: Colors.primary,
  },

  schedule: {
    marginTop: 10,

    color: '#555',
  },

  line: {
    borderBottomWidth: 1,

    borderBottomColor: '#EEEEEE',

    marginVertical: 15,
  },

  detail: {
    color: Colors.primary,

    fontWeight: 'bold',
  },
});