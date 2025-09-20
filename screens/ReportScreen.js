// // // // import React from 'react';
// // // // import { View, Text, StyleSheet } from 'react-native';
// // // // import Header from '../components/Header';

// // // // export default function ReportScreen() {
// // // //   return (
// // // //     <View style={{flex:1, backgroundColor:'#fff'}}>
// // // //       <Header title="Report Issue" />
// // // //       <View style={styles.container}>
// // // //         <Text>Report Screen Placeholder</Text>
// // // //       </View>
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   container:{flex:1, justifyContent:'center', alignItems:'center'}
// // // // });



// // // import React, { useState, useRef, useEffect } from 'react';
// // // import { View, Text, TextInput, Button, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from 'react-native';
// // // import { FontAwesome5, MaterialIcons, Entypo } from '@expo/vector-icons';

// // // export default function ReportScreen({ navigation }) {
// // //   const [photo, setPhoto] = useState(null);
// // //   const [description, setDescription] = useState('');
// // //   const [location, setLocation] = useState('Auto-detecting location...');
// // //   const [isRecording, setIsRecording] = useState(false);
// // //   const [category, setCategory] = useState('');
// // //   const [priority, setPriority] = useState('Medium');

// // //   const categories = [
// // //     "Road & Transportation",
// // //     "Water Supply",
// // //     "Electricity",
// // //     "Waste Management",
// // //     "Street Lighting",
// // //     "Public Safety",
// // //     "Other"
// // //   ];

// // //   // Simulate location detection
// // //   useEffect(() => {
// // //     const timer = setTimeout(() => {
// // //       setLocation("MG Road, Sector 14, Gurgaon, Haryana");
// // //     }, 2000);
// // //     return () => clearTimeout(timer);
// // //   }, []);

// // //   const handlePhotoCapture = () => {
// // //     Alert.alert("Simulate Camera", "This would open the camera in a real app.");
// // //     // You can integrate expo-image-picker later
// // //   };

// // //   const toggleRecording = () => {
// // //     setIsRecording(!isRecording);

// // //     if (!isRecording) {
// // //       // Simulate voice recording
// // //       setTimeout(() => {
// // //         setDescription("There is a large pothole on MG Road causing vehicle damage and traffic issues.");
// // //         setIsRecording(false);
// // //       }, 3000);
// // //     }
// // //   };

// // //   const handleSubmit = () => {
// // //     if (!category) {
// // //       Alert.alert("Error", "Please select a category");
// // //       return;
// // //     }
// // //     if (!description.trim()) {
// // //       Alert.alert("Error", "Please provide a description");
// // //       return;
// // //     }

// // //     const report = {
// // //       id: Date.now(),
// // //       category,
// // //       description,
// // //       location,
// // //       photo,
// // //       priority,
// // //       timestamp: new Date(),
// // //       status: "Submitted"
// // //     };

// // //     Alert.alert("Report Submitted", JSON.stringify(report, null, 2));
// // //     // You can send this report to backend
// // //   };

// // //   return (
// // //     <ScrollView style={styles.container}>
// // //       {/* Header */}
// // //       <TouchableOpacity onPress={() => navigation.goBack()}>
// // //         <Text style={styles.back}>← Back</Text>
// // //       </TouchableOpacity>
// // //       <Text style={styles.title}>Report Issue</Text>

// // //       {/* Photo Section */}
// // //       <View style={styles.card}>
// // //         <Text style={styles.cardTitle}>Capture Photo</Text>
// // //         {photo ? (
// // //           <View>
// // //             <Image source={{ uri: photo }} style={styles.photo} />
// // //             <Button title="Remove Photo" onPress={() => setPhoto(null)} />
// // //           </View>
// // //         ) : (
// // //           <TouchableOpacity onPress={handlePhotoCapture} style={styles.photoPlaceholder}>
// // //             <FontAwesome5 name="camera" size={36} color="gray" />
// // //             <Text style={{ color: 'gray' }}>Tap to capture photo</Text>
// // //           </TouchableOpacity>
// // //         )}
// // //       </View>

// // //       {/* Location Section */}
// // //       <View style={styles.card}>
// // //         <Text style={styles.cardTitle}>Location</Text>
// // //         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
// // //           <Entypo name="location-pin" size={20} color="red" />
// // //           <Text style={{ marginLeft: 5 }}>{location}</Text>
// // //         </View>
// // //       </View>

// // //       {/* Category Section */}
// // //       <View style={styles.card}>
// // //         <Text style={styles.cardTitle}>Category</Text>
// // //         {categories.map(cat => (
// // //           <TouchableOpacity
// // //             key={cat}
// // //             onPress={() => setCategory(cat)}
// // //             style={[styles.categoryBtn, category === cat && styles.categorySelected]}
// // //           >
// // //             <Text style={category === cat ? { color: 'white' } : {}}>{cat}</Text>
// // //           </TouchableOpacity>
// // //         ))}
// // //       </View>

// // //       {/* Description Section */}
// // //       <View style={styles.card}>
// // //         <Text style={styles.cardTitle}>Description</Text>
// // //         <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
// // //           <TouchableOpacity onPress={toggleRecording} style={styles.micBtn}>
// // //             {isRecording ? (
// // //               <MaterialIcons name="mic-off" size={24} color="white" />
// // //             ) : (
// // //               <MaterialIcons name="mic" size={24} color="white" />
// // //             )}
// // //           </TouchableOpacity>
// // //           <Text style={{ marginLeft: 8 }}>{isRecording ? 'Recording...' : 'Tap to record voice'}</Text>
// // //         </View>
// // //         <TextInput
// // //           style={styles.textarea}
// // //           multiline
// // //           placeholder="Describe the issue..."
// // //           value={description}
// // //           onChangeText={setDescription}
// // //         />
// // //       </View>

// // //       {/* Priority Section */}
// // //       <View style={styles.card}>
// // //         <Text style={styles.cardTitle}>Priority</Text>
// // //         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
// // //           {['Low', 'Medium', 'High'].map(level => (
// // //             <TouchableOpacity
// // //               key={level}
// // //               onPress={() => setPriority(level)}
// // //               style={[styles.priorityBtn, priority === level && styles.prioritySelected(level)]}
// // //             >
// // //               <Text style={priority === level ? { color: 'white' } : {}}>{level}</Text>
// // //             </TouchableOpacity>
// // //           ))}
// // //         </View>
// // //       </View>

// // //       {/* Submit Button */}
// // //       <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
// // //         <MaterialIcons name="send" size={24} color="white" />
// // //         <Text style={{ color: 'white', marginLeft: 8 }}>Submit Report</Text>
// // //       </TouchableOpacity>
// // //     </ScrollView>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
// // //   back: { color: '#007bff', marginBottom: 10 },
// // //   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
// // //   card: { padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
// // //   cardTitle: { fontWeight: 'bold', marginBottom: 10 },
// // //   photo: { width: '100%', height: 200, borderRadius: 8, marginBottom: 5 },
// // //   photoPlaceholder: { height: 200, borderWidth: 1, borderColor: 'gray', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
// // //   categoryBtn: { padding: 8, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, marginBottom: 5 },
// // //   categorySelected: { backgroundColor: '#007bff', borderColor: '#007bff', color: 'white' },
// // //   textarea: { borderWidth: 1, borderColor: '#aaa', borderRadius: 5, minHeight: 80, padding: 8, textAlignVertical: 'top' },
// // //   micBtn: { backgroundColor: '#007bff', padding: 10, borderRadius: 50 },
// // //   priorityBtn: { padding: 10, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, flex: 1, alignItems: 'center', marginRight: 5 },
// // //   prioritySelected: level => ({
// // //     backgroundColor: level === 'High' ? 'red' : level === 'Medium' ? 'orange' : 'green',
// // //     borderColor: level === 'High' ? 'red' : level === 'Medium' ? 'orange' : 'green'
// // //   }),
// // //   submitBtn: { flexDirection: 'row', backgroundColor: '#28a745', padding: 12, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10 }
// // // });


// // import React, { useState, useEffect } from 'react';
// // import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from 'react-native';
// // import { MaterialIcons, FontAwesome5, Entypo } from '@expo/vector-icons';
// // import * as ImagePicker from 'expo-image-picker';
// // import { COLORS } from '../utils/theme'; // make sure your theme has your blue variants

// // export default function ReportScreen({ navigation }) {
// //   const [photo, setPhoto] = useState(null);
// //   const [description, setDescription] = useState('');
// //   const [location, setLocation] = useState('Detecting location...');
// //   const [category, setCategory] = useState('');
// //   const [priority, setPriority] = useState('Medium');

// //   const categories = [
// //     "Road & Transportation",
// //     "Water Supply",
// //     "Electricity",
// //     "Waste Management",
// //     "Street Lighting",
// //     "Public Safety",
// //     "Other"
// //   ];

// //   // Simulate auto-location
// //   useEffect(() => {
// //     setTimeout(() => {
// //       setLocation("MG Road, Sector 14, Gurgaon, Haryana");
// //     }, 1500);
// //   }, []);

// //   // Camera capture
// //   const handlePhotoCapture = async () => {
// //     const { status } = await ImagePicker.requestCameraPermissionsAsync();
// //     if (status !== 'granted') {
// //       Alert.alert("Permission Denied", "Camera permission is required");
// //       return;
// //     }

// //     let result = await ImagePicker.launchCameraAsync({
// //       mediaTypes: ImagePicker.MediaTypeOptions.Images,
// //       quality: 0.7,
// //     });

// //     if (!result.canceled) {
// //       setPhoto(result.assets[0].uri);
// //     }
// //   };

// //   const handleSubmit = () => {
// //     if (!category || !description.trim()) {
// //       Alert.alert("Error", "Please select a category and add description");
// //       return;
// //     }

// //     const report = { id: Date.now(), photo, description, location, category, priority, status: "Submitted" };
// //     Alert.alert("Report Submitted ✅", JSON.stringify(report, null, 2));
// //   };

// //   return (
// //     <View style={{ flex: 1, backgroundColor: COLORS['#E0F2FE'] || '#E0F2FE' }}>
// //       <ScrollView contentContainerStyle={{ padding: 16 }}>
// //         {/* Back Button */}
// //         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
// //           <Text style={{ color: COLORS['#1d4ed8'], fontWeight:'600' }}>← Back</Text>
// //         </TouchableOpacity>

// //         <Text style={styles.title}>Report an Issue</Text>

// //         {/* Photo Section */}
// //         <View style={styles.card}>
// //           <Text style={styles.cardTitle}>Photo</Text>
// //           <TouchableOpacity style={styles.photoPlaceholder} onPress={handlePhotoCapture}>
// //             {photo ? <Image source={{ uri: photo }} style={styles.photo} /> :
// //               <>
// //                 <FontAwesome5 name="camera" size={36} color={COLORS['#2563eb']} />
// //                 <Text style={{ color: COLORS['#1d4ed8'], marginTop: 8 }}>Tap to capture photo</Text>
// //               </>
// //             }
// //           </TouchableOpacity>
// //         </View>

// //         {/* Location Section */}
// //         <View style={styles.card}>
// //           <Text style={styles.cardTitle}>Location</Text>
// //           <View style={{ flexDirection:'row', alignItems:'center' }}>
// //             <Entypo name="location-pin" size={20} color={COLORS['#2563eb']} />
// //             <Text style={{ marginLeft:6 }}>{location}</Text>
// //           </View>
// //         </View>

// //         {/* Category Section */}
// //         <View style={styles.card}>
// //           <Text style={styles.cardTitle}>Category</Text>
// //           <View style={{ flexDirection:'row', flexWrap:'wrap' }}>
// //             {categories.map(cat => (
// //               <TouchableOpacity
// //                 key={cat}
// //                 style={[styles.categoryBtn, category === cat && { backgroundColor: COLORS['#2563eb'] }]}
// //                 onPress={() => setCategory(cat)}
// //               >
// //                 <Text style={{ color: category === cat ? 'white' : '#000' }}>{cat}</Text>
// //               </TouchableOpacity>
// //             ))}
// //           </View>
// //         </View>

// //         {/* Description */}
// //         <View style={styles.card}>
// //           <Text style={styles.cardTitle}>Description</Text>
// //           <TextInput
// //             style={styles.textarea}
// //             multiline
// //             placeholder="Describe the issue..."
// //             value={description}
// //             onChangeText={setDescription}
// //           />
// //         </View>

// //         {/* Priority */}
// //         <View style={styles.card}>
// //           <Text style={styles.cardTitle}>Priority</Text>
// //           <View style={{ flexDirection:'row', justifyContent:'space-between' }}>
// //             {['Low','Medium','High'].map(p => (
// //               <TouchableOpacity
// //                 key={p}
// //                 style={[styles.priorityBtn, priority === p && { backgroundColor: p==='High'? '#dc2626': p==='Medium'? '#f97316': '#16a34a', borderColor: 'transparent' }]}
// //                 onPress={() => setPriority(p)}
// //               >
// //                 <Text style={{ color: priority===p? 'white':'#000' }}>{p}</Text>
// //               </TouchableOpacity>
// //             ))}
// //           </View>
// //         </View>

// //       </ScrollView>

// //       {/* Submit Button */}
// //       <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
// //         <MaterialIcons name="send" size={22} color="white" />
// //         <Text style={{ color: 'white', marginLeft: 8, fontWeight:'600' }}>Submit Report</Text>
// //       </TouchableOpacity>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   title:{ fontSize:26, fontWeight:'bold', marginBottom:16, color:'#1d4ed8' },
// //   card:{ backgroundColor:'#fff', borderRadius:12, padding:16, marginBottom:16, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2 },
// //   cardTitle:{ fontSize:16, fontWeight:'600', marginBottom:10, color:'#2563eb' },
// //   photoPlaceholder:{ height:200, borderWidth:2, borderStyle:'dashed', borderColor:'#2563eb', borderRadius:12, justifyContent:'center', alignItems:'center' },
// //   photo:{ width:'100%', height:200, borderRadius:12 },
// //   categoryBtn:{ padding:10, borderWidth:1, borderColor:'#2563eb', borderRadius:8, marginRight:8, marginBottom:8 },
// //   textarea:{ borderWidth:1, borderColor:'#2563eb', borderRadius:8, minHeight:80, padding:10, textAlignVertical:'top' },
// //   priorityBtn:{ padding:10, borderWidth:1, borderColor:'#2563eb', borderRadius:8, flex:1, marginRight:8, alignItems:'center' },
// //   submitBtn:{ flexDirection:'row', justifyContent:'center', alignItems:'center', backgroundColor:'#2563eb', padding:16, borderRadius:12, margin:16 }
// // });



// // // import React from 'react';
// // // import { View, Text, StyleSheet } from 'react-native';
// // // import Header from '../components/Header';

// // // export default function ReportScreen() {
// // //   return (
// // //     <View style={{flex:1, backgroundColor:'#fff'}}>
// // //       <Header title="Report Issue" />
// // //       <View style={styles.container}>
// // //         <Text>Report Screen Placeholder</Text>
// // //       </View>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container:{flex:1, justifyContent:'center', alignItems:'center'}
// // // });



// // import React, { useState, useRef, useEffect } from 'react';
// // import { View, Text, TextInput, Button, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from 'react-native';
// // import { FontAwesome5, MaterialIcons, Entypo } from '@expo/vector-icons';

// // export default function ReportScreen({ navigation }) {
// //   const [photo, setPhoto] = useState(null);
// //   const [description, setDescription] = useState('');
// //   const [location, setLocation] = useState('Auto-detecting location...');
// //   const [isRecording, setIsRecording] = useState(false);
// //   const [category, setCategory] = useState('');
// //   const [priority, setPriority] = useState('Medium');

// //   const categories = [
// //     "Road & Transportation",
// //     "Water Supply",
// //     "Electricity",
// //     "Waste Management",
// //     "Street Lighting",
// //     "Public Safety",
// //     "Other"
// //   ];

// //   // Simulate location detection
// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setLocation("MG Road, Sector 14, Gurgaon, Haryana");
// //     }, 2000);
// //     return () => clearTimeout(timer);
// //   }, []);

// //   const handlePhotoCapture = () => {
// //     Alert.alert("Simulate Camera", "This would open the camera in a real app.");
// //     // You can integrate expo-image-picker later
// //   };

// //   const toggleRecording = () => {
// //     setIsRecording(!isRecording);

// //     if (!isRecording) {
// //       // Simulate voice recording
// //       setTimeout(() => {
// //         setDescription("There is a large pothole on MG Road causing vehicle damage and traffic issues.");
// //         setIsRecording(false);
// //       }, 3000);
// //     }
// //   };

// //   const handleSubmit = () => {
// //     if (!category) {
// //       Alert.alert("Error", "Please select a category");
// //       return;
// //     }
// //     if (!description.trim()) {
// //       Alert.alert("Error", "Please provide a description");
// //       return;
// //     }

// //     const report = {
// //       id: Date.now(),
// //       category,
// //       description,
// //       location,
// //       photo,
// //       priority,
// //       timestamp: new Date(),
// //       status: "Submitted"
// //     };

// //     Alert.alert("Report Submitted", JSON.stringify(report, null, 2));
// //     // You can send this report to backend
// //   };

// //   return (
// //     <ScrollView style={styles.container}>
// //       {/* Header */}
// //       <TouchableOpacity onPress={() => navigation.goBack()}>
// //         <Text style={styles.back}>← Back</Text>
// //       </TouchableOpacity>
// //       <Text style={styles.title}>Report Issue</Text>

// //       {/* Photo Section */}
// //       <View style={styles.card}>
// //         <Text style={styles.cardTitle}>Capture Photo</Text>
// //         {photo ? (
// //           <View>
// //             <Image source={{ uri: photo }} style={styles.photo} />
// //             <Button title="Remove Photo" onPress={() => setPhoto(null)} />
// //           </View>
// //         ) : (
// //           <TouchableOpacity onPress={handlePhotoCapture} style={styles.photoPlaceholder}>
// //             <FontAwesome5 name="camera" size={36} color="gray" />
// //             <Text style={{ color: 'gray' }}>Tap to capture photo</Text>
// //           </TouchableOpacity>
// //         )}
// //       </View>

// //       {/* Location Section */}
// //       <View style={styles.card}>
// //         <Text style={styles.cardTitle}>Location</Text>
// //         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
// //           <Entypo name="location-pin" size={20} color="red" />
// //           <Text style={{ marginLeft: 5 }}>{location}</Text>
// //         </View>
// //       </View>

// //       {/* Category Section */}
// //       <View style={styles.card}>
// //         <Text style={styles.cardTitle}>Category</Text>
// //         {categories.map(cat => (
// //           <TouchableOpacity
// //             key={cat}
// //             onPress={() => setCategory(cat)}
// //             style={[styles.categoryBtn, category === cat && styles.categorySelected]}
// //           >
// //             <Text style={category === cat ? { color: 'white' } : {}}>{cat}</Text>
// //           </TouchableOpacity>
// //         ))}
// //       </View>

// //       {/* Description Section */}
// //       <View style={styles.card}>
// //         <Text style={styles.cardTitle}>Description</Text>
// //         <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
// //           <TouchableOpacity onPress={toggleRecording} style={styles.micBtn}>
// //             {isRecording ? (
// //               <MaterialIcons name="mic-off" size={24} color="white" />
// //             ) : (
// //               <MaterialIcons name="mic" size={24} color="white" />
// //             )}
// //           </TouchableOpacity>
// //           <Text style={{ marginLeft: 8 }}>{isRecording ? 'Recording...' : 'Tap to record voice'}</Text>
// //         </View>
// //         <TextInput
// //           style={styles.textarea}
// //           multiline
// //           placeholder="Describe the issue..."
// //           value={description}
// //           onChangeText={setDescription}
// //         />
// //       </View>

// //       {/* Priority Section */}
// //       <View style={styles.card}>
// //         <Text style={styles.cardTitle}>Priority</Text>
// //         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
// //           {['Low', 'Medium', 'High'].map(level => (
// //             <TouchableOpacity
// //               key={level}
// //               onPress={() => setPriority(level)}
// //               style={[styles.priorityBtn, priority === level && styles.prioritySelected(level)]}
// //             >
// //               <Text style={priority === level ? { color: 'white' } : {}}>{level}</Text>
// //             </TouchableOpacity>
// //           ))}
// //         </View>
// //       </View>

// //       {/* Submit Button */}
// //       <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
// //         <MaterialIcons name="send" size={24} color="white" />
// //         <Text style={{ color: 'white', marginLeft: 8 }}>Submit Report</Text>
// //       </TouchableOpacity>
// //     </ScrollView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: { flex: 1, padding: 16, backgroundColor: '#fff' },
// //   back: { color: '#007bff', marginBottom: 10 },
// //   title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
// //   card: { padding: 12, marginBottom: 15, borderWidth: 1, borderColor: '#ddd', borderRadius: 8 },
// //   cardTitle: { fontWeight: 'bold', marginBottom: 10 },
// //   photo: { width: '100%', height: 200, borderRadius: 8, marginBottom: 5 },
// //   photoPlaceholder: { height: 200, borderWidth: 1, borderColor: 'gray', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
// //   categoryBtn: { padding: 8, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, marginBottom: 5 },
// //   categorySelected: { backgroundColor: '#007bff', borderColor: '#007bff', color: 'white' },
// //   textarea: { borderWidth: 1, borderColor: '#aaa', borderRadius: 5, minHeight: 80, padding: 8, textAlignVertical: 'top' },
// //   micBtn: { backgroundColor: '#007bff', padding: 10, borderRadius: 50 },
// //   priorityBtn: { padding: 10, borderWidth: 1, borderColor: '#aaa', borderRadius: 5, flex: 1, alignItems: 'center', marginRight: 5 },
// //   prioritySelected: level => ({
// //     backgroundColor: level === 'High' ? 'red' : level === 'Medium' ? 'orange' : 'green',
// //     borderColor: level === 'High' ? 'red' : level === 'Medium' ? 'orange' : 'green'
// //   }),
// //   submitBtn: { flexDirection: 'row', backgroundColor: '#28a745', padding: 12, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 10 }
// // });


// import React, { useState, useEffect } from 'react';
// import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from 'react-native';
// import { MaterialIcons, FontAwesome5, Entypo } from '@expo/vector-icons';
// import * as ImagePicker from 'expo-image-picker';
// import { COLORS } from '../utils/theme'; // make sure your theme has your blue variants

// export default function ReportScreen({ navigation }) {
//   const [photo, setPhoto] = useState(null);
//   const [description, setDescription] = useState('');
//   const [location, setLocation] = useState('Detecting location...');
//   const [category, setCategory] = useState('');
//   const [priority, setPriority] = useState('Medium');

//   const categories = [
//     "Road & Transportation",
//     "Water Supply",
//     "Electricity",
//     "Waste Management",
//     "Street Lighting",
//     "Public Safety",
//     "Other"
//   ];

//   // Simulate auto-location
//   useEffect(() => {
//     setTimeout(() => {
//       setLocation("MG Road, Sector 14, Gurgaon, Haryana");
//     }, 1500);
//   }, []);

//   // Camera capture
//   const handlePhotoCapture = async () => {
//     const { status } = await ImagePicker.requestCameraPermissionsAsync();
//     if (status !== 'granted') {
//       Alert.alert("Permission Denied", "Camera permission is required");
//       return;
//     }

//     let result = await ImagePicker.launchCameraAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 0.7,
//     });

//     if (!result.canceled) {
//       setPhoto(result.assets[0].uri);
//     }
//   };

//   const handleSubmit = () => {
//     if (!category || !description.trim()) {
//       Alert.alert("Error", "Please select a category and add description");
//       return;
//     }

//     const report = { id: Date.now(), photo, description, location, category, priority, status: "Submitted" };
//     Alert.alert("Report Submitted ✅", JSON.stringify(report, null, 2));
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: COLORS['#E0F2FE'] || '#E0F2FE' }}>
//       <ScrollView contentContainerStyle={{ padding: 16 }}>
//         {/* Back Button */}
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
//           <Text style={{ color: COLORS['#1d4ed8'], fontWeight:'600' }}>← Back</Text>
//         </TouchableOpacity>

//         <Text style={styles.title}>Report an Issue</Text>

//         {/* Photo Section */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Photo</Text>
//           <TouchableOpacity style={styles.photoPlaceholder} onPress={handlePhotoCapture}>
//             {photo ? <Image source={{ uri: photo }} style={styles.photo} /> :
//               <>
//                 <FontAwesome5 name="camera" size={36} color={COLORS['#2563eb']} />
//                 <Text style={{ color: COLORS['#1d4ed8'], marginTop: 8 }}>Tap to capture photo</Text>
//               </>
//             }
//           </TouchableOpacity>
//         </View>

//         {/* Location Section */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Location</Text>
//           <View style={{ flexDirection:'row', alignItems:'center' }}>
//             <Entypo name="location-pin" size={20} color={COLORS['#2563eb']} />
//             <Text style={{ marginLeft:6 }}>{location}</Text>
//           </View>
//         </View>

//         {/* Category Section */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Category</Text>
//           <View style={{ flexDirection:'row', flexWrap:'wrap' }}>
//             {categories.map(cat => (
//               <TouchableOpacity
//                 key={cat}
//                 style={[styles.categoryBtn, category === cat && { backgroundColor: COLORS['#2563eb'] }]}
//                 onPress={() => setCategory(cat)}
//               >
//                 <Text style={{ color: category === cat ? 'white' : '#000' }}>{cat}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>

//         {/* Description */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Description</Text>
//           <TextInput
//             style={styles.textarea}
//             multiline
//             placeholder="Describe the issue..."
//             value={description}
//             onChangeText={setDescription}
//           />
//         </View>

//         {/* Priority */}
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Priority</Text>
//           <View style={{ flexDirection:'row', justifyContent:'space-between' }}>
//             {['Low','Medium','High'].map(p => (
//               <TouchableOpacity
//                 key={p}
//                 style={[styles.priorityBtn, priority === p && { backgroundColor: p==='High'? '#dc2626': p==='Medium'? '#f97316': '#16a34a', borderColor: 'transparent' }]}
//                 onPress={() => setPriority(p)}
//               >
//                 <Text style={{ color: priority===p? 'white':'#000' }}>{p}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>

//       </ScrollView>

//       {/* Submit Button */}
//       <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
//         <MaterialIcons name="send" size={22} color="white" />
//         <Text style={{ color: 'white', marginLeft: 8, fontWeight:'600' }}>Submit Report</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   title:{ fontSize:26, fontWeight:'bold', marginBottom:16, color:'#1d4ed8' },
//   card:{ backgroundColor:'#fff', borderRadius:12, padding:16, marginBottom:16, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2 },
//   cardTitle:{ fontSize:16, fontWeight:'600', marginBottom:10, color:'#2563eb' },
//   photoPlaceholder:{ height:200, borderWidth:2, borderStyle:'dashed', borderColor:'#2563eb', borderRadius:12, justifyContent:'center', alignItems:'center' },
//   photo:{ width:'100%', height:200, borderRadius:12 },
//   categoryBtn:{ padding:10, borderWidth:1, borderColor:'#2563eb', borderRadius:8, marginRight:8, marginBottom:8 },
//   textarea:{ borderWidth:1, borderColor:'#2563eb', borderRadius:8, minHeight:80, padding:10, textAlignVertical:'top' },
//   priorityBtn:{ padding:10, borderWidth:1, borderColor:'#2563eb', borderRadius:8, flex:1, marginRight:8, alignItems:'center' },
//   submitBtn:{ flexDirection:'row', justifyContent:'center', alignItems:'center', backgroundColor:'#2563eb', padding:16, borderRadius:12, margin:16 }
// });


import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, StyleSheet, Alert } from 'react-native';
import { MaterialIcons, FontAwesome5, Entypo } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Audio } from 'expo-av';
import { COLORS } from '../utils/theme';

export default function ReportScreen({ navigation }) {
  const [photo, setPhoto] = useState(null);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Detecting location...');
  const [category, setCategory] = useState('');
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [audioUri, setAudioUri] = useState(null);

  const categories = [
    "Road & Transportation",
    "Water Supply", 
    "Electricity",
    "Waste Management",
    "Street Lighting",
    "Public Safety",
    "Other"
  ];

  useEffect(() => {
    setTimeout(() => setLocation("MG Road, Sector 14, Gurgaon, Haryana"), 1500);
  }, []);

  // AUDIO PERMISSIONS
  const requestAudioPermission = async () => {
    const { status } = await Audio.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission Denied", "Microphone permission is required for voice recording");
      return false;
    }
    return true;
  };

  const startRecording = async () => {
    try {
      const hasPermission = await requestAudioPermission();
      if (!hasPermission) return;

      await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });

      const { recording } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);

      const interval = setInterval(() => setRecordingDuration(prev => prev + 1), 1000);
      recording._interval = interval;
    } catch (err) {
      Alert.alert('Recording Error', err.message);
    }
  };

  const stopRecording = async () => {
    if (!recording) return;
    try {
      setIsRecording(false);
      clearInterval(recording._interval);
      await recording.stopAndUnloadAsync();
      setAudioUri(recording.getURI());
      setRecording(null);
    } catch (err) {
      Alert.alert('Stop Recording Error', err.message);
    }
  };

  const playRecording = async () => {
    if (!audioUri) return;
    try {
      const { sound } = await Audio.Sound.createAsync({ uri: audioUri });
      await sound.playAsync();
    } catch (err) {
      Alert.alert('Playback Error', err.message);
    }
  };

  const deleteRecording = () => {
    setAudioUri(null);
    setRecordingDuration(0);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2,'0')}`;
  };

  // IMAGE PICKER
  const handlePhotoCapture = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Permission Denied", "Camera permission is required");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!result.canceled) setPhoto(result.assets[0].uri);
  };

  // SUBMIT REPORT
  const handleSubmit = () => {
    if (!category || (!description.trim() && !audioUri)) {
      Alert.alert("Error", "Please select a category and add either description or voice recording");
      return;
    }
    Alert.alert("Report Submitted ✅", "Your complaint has been submitted successfully!");
  };

  return (
    <View style={{ flex:1, backgroundColor: COLORS.blueLight }}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 10 }}>
          <Text style={{ color: COLORS.blueDark, fontWeight:'600' }}>← Back</Text>
        </TouchableOpacity>

        <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 16, color: 'white' }}>
  Report an Issue
</Text>


        {/* Photo Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Photo</Text>
          <TouchableOpacity style={styles.photoPlaceholder} onPress={handlePhotoCapture}>
            {photo ? <Image source={{ uri: photo }} style={styles.photo} /> :
              <>
                <FontAwesome5 name="camera" size={36} color={COLORS.blueDark} />
                <Text style={{ color: COLORS.blueDark, marginTop: 8 }}>Tap to capture photo</Text>
              </>
            }
          </TouchableOpacity>
        </View>

        {/* Location */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Location</Text>
          <View style={{ flexDirection:'row', alignItems:'center' }}>
            <Entypo name="location-pin" size={20} color={COLORS.blueDark} />
            <Text style={{ marginLeft:6 }}>{location}</Text>
          </View>
        </View>

        {/* Category */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Category</Text>
          <View style={{ flexDirection:'row', flexWrap:'wrap' }}>
            {categories.map(cat => (
              <TouchableOpacity key={cat} style={[styles.categoryBtn, category === cat && { backgroundColor: COLORS.blueDark }]} onPress={() => setCategory(cat)}>
                <Text style={{ color: category === cat ? 'white' : '#000' }}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Description */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Description</Text>
          <TextInput style={styles.textarea} multiline placeholder="Describe the issue..." value={description} onChangeText={setDescription}/>
        </View>

        {/* Voice */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Voice Recording</Text>
          {!audioUri ? (
            !isRecording ? (
              <TouchableOpacity style={styles.recordButton} onPress={startRecording}>
                <MaterialIcons name="mic" size={32} color="white" />
                <Text style={styles.recordButtonText}>Start Recording</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.recordingActive}>
                <TouchableOpacity style={styles.stopButton} onPress={stopRecording}>
                  <MaterialIcons name="stop" size={32} color="white"/>
                </TouchableOpacity>
                <View style={{marginLeft:16}}>
                  <Text style={{ fontWeight:'600', color:'#dc2626' }}>Recording...</Text>
                  <Text>{formatDuration(recordingDuration)}</Text>
                </View>
              </View>
            )
          ) : (
            <View style={styles.audioPlayer}>
              <TouchableOpacity style={styles.playButton} onPress={playRecording}>
                <MaterialIcons name="play-arrow" size={24} color={COLORS.blueDark}/>
              </TouchableOpacity>
              <View style={{ marginLeft:12, flex:1 }}>
                <Text style={{ fontWeight:'600' }}>Voice Recording</Text>
                <Text>{formatDuration(recordingDuration)}</Text>
              </View>
              <TouchableOpacity onPress={deleteRecording}><MaterialIcons name="delete" size={20} color="#dc2626"/></TouchableOpacity>
            </View>
          )}
        </View>

      </ScrollView>

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <MaterialIcons name="send" size={22} color="white"/>
        <Text style={{ color:'white', marginLeft:8, fontWeight:'600'}}>Submit Report</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize:26, fontWeight:'bold', marginBottom:16, color: COLORS.blueDark },
  card: { backgroundColor:'#fff', borderRadius:12, padding:16, marginBottom:16, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2 },
  cardTitle: { fontSize:16, fontWeight:'600', marginBottom:10, color: COLORS.blueDark },
  photoPlaceholder: { height:200, borderWidth:2, borderStyle:'dashed', borderColor: COLORS.blueDark, borderRadius:12, justifyContent:'center', alignItems:'center' },
  photo: { width:'100%', height:200, borderRadius:12 },
  categoryBtn: { padding:10, borderWidth:1, borderColor: COLORS.blueDark, borderRadius:8, marginRight:8, marginBottom:8 },
  textarea: { borderWidth:1, borderColor: COLORS.blueDark, borderRadius:8, minHeight:80, padding:10, textAlignVertical:'top' },
  recordButton: { backgroundColor:'#dc2626', borderRadius:50, width:100, height:100, justifyContent:'center', alignItems:'center', alignSelf:'center', marginBottom:8 },
  recordButtonText: { color:'white', marginTop:8, fontWeight:'600', fontSize:12 },
  recordingActive: { flexDirection:'row', alignItems:'center', padding:16, backgroundColor:'#fee2e2', borderRadius:12, width:'100%' },
  stopButton: { backgroundColor:'#dc2626', borderRadius:25, width:50, height:50, justifyContent:'center', alignItems:'center' },
  audioPlayer: { flexDirection:'row', alignItems:'center', padding:12, backgroundColor:'#f3f4f6', borderRadius:12 },
  playButton: { width:40, height:40, borderRadius:20, backgroundColor:'#e0f2fe', justifyContent:'center', alignItems:'center' },
  submitBtn: { flexDirection:'row', justifyContent:'center', alignItems:'center', backgroundColor: COLORS.blueDark, padding:16, borderRadius:12, margin:16 }
});
