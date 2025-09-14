import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Linking } from 'react-native';

export default function HelplineButton() {
  return (
    <TouchableOpacity style={styles.btn} onPress={()=>Linking.openURL('tel:1800123456')}>
      <Text style={styles.txt}>Call Helpline</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn:{backgroundColor:'#138808', padding:12, borderRadius:8, alignItems:'center'},
  txt:{color:'#fff', fontWeight:'700'}
});
