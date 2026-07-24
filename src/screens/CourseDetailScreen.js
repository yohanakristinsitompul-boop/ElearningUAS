import React from 'react';
import {
  View,
  Text,
 StyleSheet,
} from 'react-native';

import Colors from '../constants/colors';

export default function CourseDetailScreen({
  route,
}) {
  const { course } = route.params;

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {course.nama}
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Jadwal
        </Text>

        <Text style={styles.text}>
          {course.jadwal}
        </Text>

      </View>

      <View style={styles.card}>

        <Text style={styles.label}>
          Deskripsi
        </Text>

        <Text style={styles.text}>
          {course.deskripsi}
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
    fontSize:26,
    fontWeight:'bold',
    color:Colors.primary,
    marginBottom:20,
  },

  card:{
    backgroundColor:'white',

    padding:20,

    borderRadius:15,

    marginBottom:20,

    elevation:4,
  },

  label:{
    fontWeight:'bold',

    marginBottom:10,

    fontSize:18,
  },

  text:{
    fontSize:16,

    color:'#444',
  }

});