import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS } from '../utils/theme';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login'); // Navigate to Login after 3 seconds
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      {/* Optional: Add an app logo here */}
      <Text style={styles.title}>Jan Seva Connect</Text>
      <Text style={styles.subtitle}>Citizen Issue Reporting</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:COLORS.white
  },
  title:{
    fontSize:28,
    fontWeight:'700',
    color:COLORS.saffron,
    marginBottom:12
  },
  subtitle:{
    fontSize:16,
    color:COLORS.green,
    fontWeight:'600'
  }
});
