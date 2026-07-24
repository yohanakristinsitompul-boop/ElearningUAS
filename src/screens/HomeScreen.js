import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import Colors from '../constants/colors';
import { loadData } from '../services/storage';

export default function HomeScreen() {

  const [jumlahProgress, setJumlahProgress] = useState(0);

  useEffect(() => {
    getProgress();
  }, []);

  const getProgress = async () => {
    const data = await loadData('progress');

    if (data) {
      setJumlahProgress(data.length);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        🎓 E-Learning Kampus
      </Text>

      <Text style={styles.welcome}>
        Selamat Datang,
      </Text>

      <Text style={styles.name}>
        Yohana Kristin Sitompul
      </Text>

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          📚 Mata Kuliah
        </Text>

        <Text style={styles.cardText}>
          4 Mata Kuliah Aktif
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          📈 Progress Belajar
        </Text>

        <Text style={styles.cardText}>
          {jumlahProgress} Progress Tersimpan
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          👤 Profil
        </Text>

        <Text style={styles.cardText}>
          Mahasiswa Sistem Informasi
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:'#F4F8FB',
    padding:20,
  },

  title:{
    fontSize:30,
    fontWeight:'bold',
    color:Colors.primary,
    marginTop:20,
    marginBottom:15,
    textAlign:'center',
  },

  welcome:{
    fontSize:18,
    color:'#555',
  },

  name:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:30,
  },

  card:{
    backgroundColor:'white',
    padding:20,
    borderRadius:15,
    marginBottom:18,

    elevation:4,
  },

  cardTitle:{
    fontSize:20,
    fontWeight:'bold',
    color:Colors.primary,
    marginBottom:10,
  },

  cardText:{
    fontSize:16,
  }

});