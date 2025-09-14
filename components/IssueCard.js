import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function IssueCard({ title }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{backgroundColor:'#fff', padding:12, borderRadius:8, marginVertical:6, elevation:2},
  text:{fontWeight:'700'}
});
