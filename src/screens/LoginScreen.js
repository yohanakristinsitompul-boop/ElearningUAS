import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import Colors from '../constants/colors';
import { loadData, saveData } from '../services/storage';

export default function LoginScreen({ navigation }) {
  const [nim, setNim] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const user = await loadData('user');

    if (user) {
      navigation.replace('Main');
    }
  };

  const handleLogin = async () => {
    if (!nim.trim() || !password.trim()) {
      Alert.alert('Validasi', 'NIM dan Password harus diisi.');
      return;
    }

    if (nim.length < 8) {
      Alert.alert('Validasi', 'NIM minimal 8 karakter.');
      return;
    }

    const user = {
      nim,
      password,
    };

    await saveData('user', user);

    navigation.replace('Main');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>E-Learning Kampus</Text>

      <Text style={styles.subtitle}>
        Silakan login untuk melanjutkan
      </Text>

      <TextInput
        placeholder="Masukkan NIM"
        value={nim}
        onChangeText={setNim}
        style={styles.input}
        keyboardType="numeric"
      />

      <TextInput
        placeholder="Masukkan Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}>
          LOGIN
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    padding: 25,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 35,
    color: Colors.gray,
  },

  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
  },

  button: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16,
  },
});