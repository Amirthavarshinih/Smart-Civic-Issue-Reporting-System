import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function OfflineDrafts() {
  return (
    <View style={{flex:1, backgroundColor:'#fff'}}>
      <Header title="Offline Drafts" />
      <View style={styles.container}>
        <Text>Offline Drafts Placeholder</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', alignItems:'center'}
});
