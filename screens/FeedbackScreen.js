import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function FeedbackScreen() {
  return (
    <View style={{flex:1, backgroundColor:'#fff'}}>
      <Header title="Feedback" />
      <View style={styles.container}>
        <Text>Feedback Screen Placeholder</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, justifyContent:'center', alignItems:'center'}
});
