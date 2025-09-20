import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../utils/theme';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.white }}>
      <Header title="Profile" navigation={navigation} />
      <View style={styles.container}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/300' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>John Doe</Text>
        <Text style={styles.email}>john.doe@example.com</Text>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={{ color: COLORS.white, fontWeight: '600' }}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  email: { fontSize: 16, color: '#6b7280', marginBottom: 24 },
  logoutBtn: {
    backgroundColor: COLORS.bluePrimary,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
});
