// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Header from '../components/Header';

// export default function VoicebotPanel() {
//   return (
//     <View style={{flex:1, backgroundColor:'#fff'}}>
//       <Header title="Voicebot Assistant" />
//       <View style={styles.container}>
//         <Text>Voicebot Panel Placeholder</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container:{flex:1, justifyContent:'center', alignItems:'center'}
// });


import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import Header from '../components/Header';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

export default function VoicebotPanel() {
  const [query, setQuery] = useState('');
  const [responses, setResponses] = useState([]);

  const handleAskAI = () => {
    if (!query.trim()) return;
    // Simulate AI response
    const aiResponse = `AI Response for: "${query}"`;
    setResponses([aiResponse, ...responses]);
    setQuery('');
  };

  return (
    <View style={{flex:1, backgroundColor:COLORS.white}}>
      <Header title="Voicebot Assistant" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.infoText}>
          Ask questions or get suggestions about nearby issues, reports, or drafts.
        </Text>

        {/* Input Section */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Type your question..."
            value={query}
            onChangeText={setQuery}
          />
          <TouchableOpacity onPress={handleAskAI} style={styles.askButton}>
            <MaterialIcons name="send" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Responses */}
        <View style={styles.responses}>
          {responses.map((res, idx) => (
            <View key={idx} style={styles.responseCard}>
              <Text style={styles.responseText}>{res}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding:16, alignItems:'center' },
  infoText: { fontSize:14, color:COLORS.gray, textAlign:'center', marginBottom:20 },
  inputContainer: { flexDirection:'row', width:'100%', marginBottom:20 },
  textInput: { flex:1, borderWidth:1, borderColor:COLORS.gray, borderRadius:8, padding:10 },
  askButton: { backgroundColor:COLORS.purple, padding:10, borderRadius:8, marginLeft:8, justifyContent:'center', alignItems:'center' },
  responses: { width:'100%' },
  responseCard: { backgroundColor:'#f7f7f7', padding:12, borderRadius:8, marginBottom:8 },
  responseText: { color:COLORS.black }
});
