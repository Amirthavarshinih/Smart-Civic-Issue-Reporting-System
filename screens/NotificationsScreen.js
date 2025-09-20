import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/Header';
import { COLORS } from '../utils/theme';

export default function NotificationsScreen({ navigation }) {
  // Example notifications
  const notifications = [
    { id: 1, message: 'Your report on MG Road is in progress.' },
    { id: 2, message: 'New update from municipal office.' },
    { id: 3, message: 'Your feedback has been submitted successfully.' },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.white }}>
      <Header title="Notifications" navigation={navigation} />
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {notifications.map(notif => (
          <View key={notif.id} style={styles.notificationCard}>
            <Text style={styles.text}>{notif.message}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  notificationCard: {
    backgroundColor: COLORS.blueLight,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  text: {
    color: COLORS.white,
  },
});
