// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Header from '../components/Header';

// export default function TrackProgress() {
//   return (
//     <View style={{flex:1, backgroundColor:'#fff'}}>
//       <Header title="Track Progress" />
//       <View style={styles.container}>
//         <Text>Track Progress Placeholder</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container:{flex:1, justifyContent:'center', alignItems:'center'}
// });



import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Header from '../components/Header';
import { AntDesign, MaterialIcons, Feather } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

export default function TrackProgressScreen({ navigation }) {
  const [reports] = useState([
    {
      id: 1,
      title: 'Pothole on MG Road',
      location: 'MG Road, Sector 14',
      priority: 'High',
      status: 'In Progress',
      submittedDate: '2024-01-15',
      timeline: [
        { stage: 'Reported', date: '2024-01-15 10:30 AM', completed: true },
        { stage: 'Acknowledged', date: '2024-01-15 02:15 PM', completed: true },
        { stage: 'Assigned', date: '2024-01-16 09:00 AM', completed: true },
        { stage: 'In Progress', date: '2024-01-17 11:00 AM', completed: true },
        { stage: 'Resolved', date: 'Expected: 2024-01-19', completed: false },
      ],
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Resolved': return COLORS.green;
      case 'In Progress': return COLORS.orange;
      case 'Assigned': return COLORS.blue;
      default: return COLORS.gray;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return COLORS.red;
      case 'Medium': return COLORS.orange;
      case 'Low': return COLORS.green;
      default: return COLORS.gray;
    }
  };

  const renderTimeline = (timeline) => {
    return timeline.map((stage, index) => {
      const icon = stage.completed 
        ? <AntDesign name="checkcircle" size={16} color={COLORS.green} /> 
        : <MaterialIcons name="schedule" size={16} color={COLORS.orange} />;
      return (
        <View key={index} style={styles.timelineRow}>
          <View style={styles.timelineIcon}>
            {icon}
            {index < timeline.length - 1 && <View style={[styles.timelineLine, {backgroundColor: stage.completed ? COLORS.green : COLORS.gray}]} />}
          </View>
          <View style={{marginLeft:8, flex:1}}>
            <View style={{flexDirection:'row', justifyContent:'space-between'}}>
              <Text style={{fontWeight:'600', color: stage.completed ? COLORS.black : COLORS.gray}}>{stage.stage}</Text>
              <Text style={{fontSize:10, color:COLORS.gray}}>{stage.date}</Text>
            </View>
          </View>
        </View>
      );
    });
  };

  return (
    <View style={{flex:1, backgroundColor:COLORS.white}}>
      <Header title="Track Progress" />
      <ScrollView contentContainerStyle={{padding:12}}>
        {reports.map(report => {
          const progressPercent = Math.round((report.timeline.filter(t => t.completed).length / report.timeline.length) * 100);
          return (
            <View key={report.id} style={styles.card}>
              <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:6}}>
                <View style={{flex:1}}>
                  <Text style={{fontWeight:'600', fontSize:14}}>{report.title}</Text>
                  <View style={{flexDirection:'row', alignItems:'center', marginTop:2}}>
                    <Feather name="map-pin" size={12} color={COLORS.gray} />
                    <Text style={{marginLeft:4, fontSize:12, color:COLORS.gray}}>{report.location}</Text>
                  </View>
                </View>
                <View style={{alignItems:'flex-end'}}>
                  <Text style={{color:getStatusColor(report.status), fontWeight:'600'}}>{report.status}</Text>
                  <Text style={{color:getPriorityColor(report.priority), fontSize:12}}>{report.priority} Priority</Text>
                </View>
              </View>

              {renderTimeline(report.timeline)}

              <View style={{marginTop:8}}>
                <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:4}}>
                  <Text style={{fontSize:10, color:COLORS.gray}}>Overall Progress</Text>
                  <Text style={{fontSize:10, color:COLORS.gray}}>{progressPercent}%</Text>
                </View>
                <View style={{width:'100%', height:6, backgroundColor:'#eee', borderRadius:3}}>
                  <View style={{width:`${progressPercent}%`, height:6, borderRadius:3, backgroundColor:COLORS.green}} />
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {backgroundColor:'#fff', padding:12, borderRadius:10, marginBottom:12, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2},
  timelineRow: {flexDirection:'row', marginBottom:10},
  timelineIcon: {width:24, alignItems:'center', marginTop:2},
  timelineLine: {width:2, flex:1, marginTop:4}
});
