// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Header from '../components/Header';

// export default function ReportScreen() {
//   return (
//     <View style={{flex:1, backgroundColor:'#fff'}}>
//       <Header title="Report Issue" />
//       <View style={styles.container}>
//         <Text>Report Screen Placeholder</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container:{flex:1, justifyContent:'center', alignItems:'center'}
// });



import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from 'react-native';
import { FontAwesome5, MaterialIcons, Entypo } from '@expo/vector-icons';

export default function ReportScreen({ navigation }) {
  const [photo, setPhoto] = useState(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Auto-detecting location...');
  const [isRecording, setIsRecording] = useState(false);
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('Medium');

  const categories = [
    "Road & Transportation",
    "Water Supply",
    "Electricity",
    "Waste Management",
    "Street Lighting",
    "Public Safety",
    "Other"
  ];

  // Simulate location detection
  useEffect(() => {
    const timer = setTimeout(() => {
      setLocation("MG Road, Sector 14, Gurgaon, Haryana");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handlePhotoCapture = () => {
    Alert.alert("Simulate Camera", "This would open the camera in a real app.");
    // You can integrate expo-image-picker later
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);

    if (!isRecording) {
      // Simulate voice recording
      setTimeout(() => {
        setDescription("There is a large pothole on MG Road causing vehicle damage and traffic issues.");
        setIsRecording(false);
      }, 3000);
    }
  };

  const handleSubmit = () => {
    if (!category) {
      Alert.alert("Error", "Please select a category");
      return;
    }
    if (!description.trim()) {
      Alert.alert("Error", "Please provide a description");
      return;
    }

    const report = {
      id: Date.now(),
      category,
      description,
      location,
      photo,
      priority,
      timestamp: new Date(),
      status: "Submitted"
    };

    Alert.alert("Report Submitted", JSON.stringify(report, null, 2));
    // You can send this report to backend
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Report Issue</Text>

      {/* Photo Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Capture Photo</Text>
        {photo ? (
          <View>
            <Image source={{ uri: photo }} style={styles.photo} />
            <Button title="Remove Photo" onPress={() => setPhoto(null)} />
          </View>
        ) : (
          <TouchableOpacity onPress={handlePhotoCapture} style={styles.photoPlaceholder}>
            <FontAwesome5 name="camera" size={36} color="gray" />
            <Text style={{ color: 'gray' }}>Tap to capture photo</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Location Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Location</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Entypo name="location-pin" size={20} color="red" />
          <Text style={{ marginLeft: 5 }}>{location}</Text>
        </View>
      </View>

      {/* Category Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Category</Text>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => setCategory(cat)}
            style={[styles.categoryBtn, category === cat && styles.categorySelected]}
          >
            <Text style={category === cat ? { color: 'white' } : {}}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Description Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Description</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
          <TouchableOpacity onPress={toggleRecording} style={styles.micBtn}>
            {isRecording ? (
              <MaterialIcons name="mic-off" size={24} color="white" />
            ) : (
              <MaterialIcons name="mic" size={24} color="white" />
            )}
          </TouchableOpacity>
          <Text style={{ marginLeft: 8 }}>{isRecording ? 'Recording...' : 'Tap to record voice'}</Text>
        </View>
        <TextInput
          style={styles.textarea}
          multiline
          placeholder="Describe the issue..."
          value={description}
          onChangeText={setDescription}
        />
      </View>

      {/* Priority Section */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Priority</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {['Low', 'Medium', 'High'].map(level => (
            <TouchableOpacity
              key={level}
              onPress={() => setPriority(level)}
              style={[styles.priorityBtn, priority === level && styles.prioritySelected(level)]}
            >
              <Text style={priority === level ? { color: 'white' } : {}}>{level}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Submit Button */}
      <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
        <MaterialIcons name="send" size={24} color="white" />
        <Text style={{ color: 'white', marginLeft: 8 }}>Submit Report</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  back: { color: '#007bff', marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
  cardTitle: { fontWeight: 'bold', marginBottom: 10 },
  photo: { width: '100%', height: 200, borderRadius: 8, marginBottom: 5 },
  photoPlaceholder: { height: 200, borderWidth: 1, borderColor: 'gray', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
  categoryBtn: { padding: 8, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, marginBottom: 5 },
  categorySelected: { backgroundColor: '#007bff', borderColor: '#007bff', color: 'white' },
  textarea: { borderWidth: 1, borderColor: '#aaa', borderRadius: 5, minHeight: 80, padding: 8, textAlignVertical: 'top' },
  micBtn: { backgroundColor: '#007bff', padding: 10, borderRadius: 50 },
  priorityBtn: { padding: 10, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, flex: 1, alignItems: 'center', marginRight: 5 },
  prioritySelected: level => ({
    backgroundColor: level === 'High' ? 'red' : level === 'Medium' ? 'orange' : 'green',
    borderColor: level === 'High' ? 'red' : level === 'Medium' ? 'orange' : 'green'
  }),
  submitBtn: { flexDirection: 'row', backgroundColor: '#28a745', padding: 12, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10 }
});
