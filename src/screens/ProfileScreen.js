import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import Colors from '../constants/colors';
import {
  loadData,
  saveData,
  removeData,
} from '../services/storage';

export default function ProfileScreen({ navigation }) {
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadProfileImage();
  }, []);

  const loadProfileImage = async () => {
    const savedImage = await loadData('profileImage');

    if (savedImage) {
      setImage(savedImage);
    }
  };

  const pickImage = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Izin Ditolak',
        'Aplikasi memerlukan izin untuk mengakses galeri.'
      );
      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

    if (!result.canceled) {
      const uri = result.assets[0].uri;

      setImage(uri);

      await saveData('profileImage', uri);
    }
  };

  const logout = async () => {
    await removeData('user');

    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Profil Mahasiswa
      </Text>

      {image ? (
        <Image
          source={{ uri: image }}
          style={styles.image}
        />
      ) : (
        <View style={styles.placeholder}>
          <Text>Belum Ada Foto</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={pickImage}
      >
        <Text style={styles.buttonText}>
          Upload Foto Tugas
        </Text>
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <Text style={styles.info}>
          Nama : Yohana Kristin Sitompul
        </Text>

        <Text style={styles.info}>
          Prodi : Sistem Informasi
        </Text>

        <Text style={styles.info}>
          Universitas Prima Indonesia
        </Text>
      </View>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
      >
        <Text style={styles.logoutText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.primary,
    marginTop: 20,
    marginBottom: 20,
  },

  image: {
    width: 180,
    height: 180,
    borderRadius: 10,
    marginBottom: 20,
  },

  placeholder: {
    width: 180,
    height: 180,
    borderRadius: 10,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    width: '100%',
  },

  buttonText: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: 'bold',
  },

  infoContainer: {
    width: '100%',
    marginTop: 30,
  },

  info: {
    fontSize: 16,
    marginBottom: 10,
  },

  logoutButton: {
    backgroundColor: '#D32F2F',
    width: '100%',
    padding: 15,
    borderRadius: 10,
    marginTop: 40,
  },

  logoutText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});