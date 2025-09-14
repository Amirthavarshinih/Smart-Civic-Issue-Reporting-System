import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header({ title }) {
  return (
    <View style={styles.header}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor:'#FF9933', padding:16 },
  text: { color:'#fff', fontSize:18, fontWeight:'700', textAlign:'center' }
});
