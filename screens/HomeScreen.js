// import React from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
// import Header from '../components/Header';
// import HelplineButton from '../components/HelplineButton';
// import { COLORS } from '../utils/theme';

// export default function HomeScreen({ navigation }) {
//   const buttons = [
//     {label:'Report Issue', screen:'Report', color:COLORS.saffron},
//     {label:'Nearby Issues', screen:'Feed', color:COLORS.green},
//     {label:'Track Progress', screen:'Track', color:COLORS.saffron},
//     {label:'Offline Drafts', screen:'Drafts', color:COLORS.green},
//     {label:'Open Voicebot', screen:'Voicebot', color:COLORS.saffron},
//   ];

//   return (
//     <View style={{flex:1, backgroundColor:COLORS.white}}>
//       <Header title="Jan Seva Connect - Home" />
//       <ScrollView contentContainerStyle={styles.container}>
//         {buttons.map((btn, i)=>(
//           <TouchableOpacity 
//             key={i} 
//             style={[styles.btn,{backgroundColor:btn.color}]} 
//             onPress={()=>navigation.navigate(btn.screen)}
//           >
//             <Text style={styles.btnText}>{btn.label}</Text>
//           </TouchableOpacity>
//         ))}
//         <HelplineButton />
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container:{flexGrow:1, justifyContent:'center', alignItems:'center', padding:16},
//   btn:{padding:16, borderRadius:10, width:'100%', marginVertical:10, alignItems:'center'},
//   btnText:{color:COLORS.white, fontWeight:'700', fontSize:16}
// });



// import React, { useState } from "react";
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
// import { MaterialIcons, FontAwesome, Feather } from '@expo/vector-icons';
// import { COLORS } from '../utils/theme';
// import HelplineButton from '../components/HelplineButton';
// import Header from '../components/Header';

// export default function HomeScreen({ navigation }) {
//   const [userName] = useState("Rajesh Kumar"); // Demo name
//   const [activeReports] = useState(3); // Demo active reports

//   // Quick Actions
//   const quickActions = [
//     { id: 'report', title: 'Report Issue', subtitle: 'One-tap photo capture', icon: MaterialIcons, iconName: 'camera-alt', color: COLORS.saffron, screen: 'Report' },
//     { id: 'nearby', title: 'Nearby Issues', subtitle: 'Community feed', icon: Feather, iconName: 'map-pin', color: COLORS.green, screen: 'Feed' },
//     { id: 'track', title: 'Track Progress', subtitle: `${activeReports} active reports`, icon: MaterialIcons, iconName: 'access-time', color: COLORS.saffron, screen: 'Track' },
//     { id: 'helpline', title: 'Call Helpline', subtitle: '1800-123-4567', icon: MaterialIcons, iconName: 'phone', color: COLORS.red, screen: null },
//   ];

//   // Recent Updates Demo
//   const recentUpdates = [
//     { id: 1, title: "Pothole on MG Road", status: "In Progress", priority: "High", location: "MG Road, Sector 14", time: "2 hours ago" },
//     { id: 2, title: "Street Light Not Working", status: "Assigned", priority: "Medium", location: "Park Street, Sector 18", time: "1 day ago" },
//     { id: 3, title: "Water Leakage", status: "Resolved", priority: "High", location: "Main Road, Sector 12", time: "3 days ago" },
//   ];

//   const getStatusColor = (status) => {
//     switch(status){
//       case 'Resolved': return { color: COLORS.green };
//       case 'In Progress': return { color: COLORS.orange };
//       case 'Assigned': return { color: COLORS.blue };
//       default: return { color: COLORS.gray };
//     }
//   };

//   const getPriorityColor = (priority) => {
//     switch(priority){
//       case 'High': return { color: COLORS.red };
//       case 'Medium': return { color: COLORS.orange };
//       case 'Low': return { color: COLORS.green };
//       default: return { color: COLORS.gray };
//     }
//   };

//   return (
//     <View style={{flex:1, backgroundColor: COLORS.white}}>
//       <Header title="Jan Seva Connect - Home" />
//       <ScrollView contentContainerStyle={styles.container}>
//         {/* Welcome */}
//         <View style={{marginBottom:16, alignItems:'center'}}>
//           <Text style={{fontSize:24, fontWeight:'bold', color:COLORS.black}}>Welcome, {userName}</Text>
//           <Text style={{color:COLORS.gray, marginTop:4}}>Help us build a better community together</Text>
//         </View>

//         {/* Quick Actions */}
//         <View style={styles.quickActions}>
//           {quickActions.map((action) => {
//             const Icon = action.icon;
//             return (
//               <TouchableOpacity
//                 key={action.id}
//                 style={[styles.actionCard, {backgroundColor: action.color}]}
//                 onPress={() => {
//                   if(action.screen) navigation.navigate(action.screen);
//                   else if(action.id === 'helpline') { /* call helpline */ alert('Call: 18001234567'); }
//                 }}
//               >
//                 <Icon name={action.iconName} size={24} color="#fff" style={{marginBottom:8}}/>
//                 <Text style={styles.actionTitle}>{action.title}</Text>
//                 <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
//               </TouchableOpacity>
//             )
//           })}
//         </View>

//         {/* Offline & Voice buttons */}
//         <View style={styles.rowButtons}>
//           <TouchableOpacity style={[styles.rowBtn, {backgroundColor: COLORS.green}]} onPress={()=>navigation.navigate('Drafts')}>
//             <MaterialIcons name="description" size={16} color="#fff" style={{marginRight:6}}/>
//             <Text style={styles.rowBtnText}>Offline Drafts</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={[styles.rowBtn, {backgroundColor: COLORS.saffron}]} onPress={()=>navigation.navigate('Voicebot')}>
//             <MaterialIcons name="record-voice-over" size={16} color="#fff" style={{marginRight:6}}/>
//             <Text style={styles.rowBtnText}>Voice Report</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Recent Updates */}
//         <View style={styles.recentCard}>
//           <View style={styles.recentHeader}>
//             <Text style={{fontWeight:'bold', fontSize:16}}>Recent Updates</Text>
//             <TouchableOpacity onPress={()=>navigation.navigate('Track')}>
//               <Text style={{color: COLORS.blue}}>View All</Text>
//             </TouchableOpacity>
//           </View>
//           {recentUpdates.map(update=>(
//             <View key={update.id} style={styles.updateCard}>
//               <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:4}}>
//                 <Text style={{fontWeight:'600'}}>{update.title}</Text>
//                 <Text style={[{fontSize:12, fontWeight:'600'}, getStatusColor(update.status)]}>{update.status}</Text>
//               </View>
//               <View style={{flexDirection:'row', justifyContent:'space-between', fontSize:12, color:COLORS.gray}}>
//                 <View style={{flexDirection:'row', alignItems:'center'}}>
//                   <Feather name="map-pin" size={12} color={COLORS.gray} />
//                   <Text style={{marginLeft:4, fontSize:12}}>{update.location}</Text>
//                 </View>
//                 <View style={{flexDirection:'row', alignItems:'center'}}>
//                   <Text style={[{fontSize:12, paddingHorizontal:4, borderRadius:4}, getPriorityColor(update.priority)]}>{update.priority}</Text>
//                   <Text style={{fontSize:12, marginLeft:4}}>{update.time}</Text>
//                 </View>
//               </View>
//             </View>
//           ))}
//         </View>

//         {/* Emergency Notice */}
//         <View style={[styles.demoBox, {backgroundColor: COLORS.red+'20', borderColor: COLORS.red+'40'}]}>
//           <View style={{flexDirection:'row', alignItems:'center', marginBottom:4}}>
//             <MaterialIcons name="warning" size={20} color={COLORS.red}/>
//             <Text style={{fontWeight:'bold', color:COLORS.red, marginLeft:6}}>Emergency Reports</Text>
//           </View>
//           <Text style={{fontSize:12, color:COLORS.red+'80'}}>
//             For life-threatening emergencies, call 112 immediately. This app is for civic infrastructure issues only.
//           </Text>
//         </View>

//         {/* Helpline button */}
//         <HelplineButton />

//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {flexGrow:1, padding:16},
//   quickActions: {flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between', marginBottom:16},
//   actionCard: {width:'48%', borderRadius:10, padding:12, marginBottom:12, justifyContent:'center', alignItems:'center'},
//   actionTitle: {color:'#fff', fontWeight:'600', fontSize:14},
//   actionSubtitle: {color:'#fff', fontSize:12, textAlign:'center'},
//   rowButtons: {flexDirection:'row', justifyContent:'space-between', marginBottom:16},
//   rowBtn: {flex:1, flexDirection:'row', justifyContent:'center', alignItems:'center', paddingVertical:10, borderRadius:8, marginHorizontal:4},
//   rowBtnText: {color:'#fff', fontWeight:'700', fontSize:14},
//   recentCard: {backgroundColor:'#f9f9f9', padding:12, borderRadius:10, marginBottom:16},
//   recentHeader: {flexDirection:'row', justifyContent:'space-between', marginBottom:8},
//   updateCard: {backgroundColor:COLORS.white, padding:8, borderRadius:8, marginBottom:8, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2},
//   demoBox: {padding:8, borderWidth:1, borderRadius:8, marginBottom:16}
// });


import React, { useState } from "react";
import { 
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated 
} from "react-native";
import { MaterialIcons, Feather } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient"; // for gradients
import { COLORS } from '../utils/theme';
import HelplineButton from '../components/HelplineButton';
import Header from '../components/Header';

export default function HomeScreen({ navigation }) {
  const [userName] = useState("Rajesh Kumar"); 
  const [activeReports] = useState(3);

  const quickActions = [
    { id: 'report', title: 'Report Issue', subtitle: 'One-tap photo capture', icon: MaterialIcons, iconName: 'camera-alt', colors: ['#3b82f6', '#2563eb'], screen: 'Report' },
    { id: 'nearby', title: 'Nearby Issues', subtitle: 'Community feed', icon: Feather, iconName: 'map-pin', colors: ['#18bbe0', '#1d4ed8'], screen: 'Feed' },
    { id: 'track', title: 'Track Progress', subtitle: `${activeReports} active reports`, icon: MaterialIcons, iconName: 'access-time', colors: ['#2563eb', '#1d4ed8'], screen: 'Track' },
    { id: 'helpline', title: 'Call Helpline', subtitle: '1800-123-4567', icon: MaterialIcons, iconName: 'phone', colors: ['#ef4444', '#dc2626'], screen: null },
  ];

  const recentUpdates = [
    { id: 1, title: "Pothole on MG Road", status: "In Progress", priority: "High", location: "MG Road, Sector 14", time: "2 hours ago" },
    { id: 2, title: "Street Light Not Working", status: "Assigned", priority: "Medium", location: "Park Street, Sector 18", time: "1 day ago" },
    { id: 3, title: "Water Leakage", status: "Resolved", priority: "High", location: "Main Road, Sector 12", time: "3 days ago" },
  ];

  const getStatusStyle = (status) => {
    switch(status){
      case 'Resolved': return { color: '#16a34a', bg: '#dcfce7' };
      case 'In Progress': return { color: '#f59e0b', bg: '#fef3c7' };
      case 'Assigned': return { color: '#2563eb', bg: '#dbeafe' };
      default: return { color: '#6b7280', bg: '#f3f4f6' };
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority){
      case 'High': return '#ef4444';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#16a34a';
      default: return '#6b7280';
    }
  };

  return (
    <View style={{flex:1, backgroundColor: COLORS.white}}>
      <Header title="Jan Seva Connect" />
      <ScrollView contentContainerStyle={styles.container}>
        
        {/* Welcome */}
        <View style={styles.welcomeBox}>
          <Text style={styles.welcomeText}>Welcome, {userName}</Text>
          <Text style={styles.welcomeSub}>Help us build a better community together</Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <TouchableOpacity
                key={action.id}
                activeOpacity={0.8}
                style={styles.actionWrapper}
                onPress={() => {
                  if(action.screen) navigation.navigate(action.screen);
                  else if(action.id === 'helpline') alert('Call: 18001234567');
                }}
              >
                <LinearGradient colors={action.colors} style={styles.actionCard}>
                  <Icon name={action.iconName} size={28} color="#fff" style={{marginBottom:8}}/>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </LinearGradient>
              </TouchableOpacity>
            )
          })}
        </View>

        {/* Offline & Voice */}
        <View style={styles.rowButtons}>
          <TouchableOpacity style={[styles.rowBtn, {backgroundColor: '#1d4ed8'}]} onPress={()=>navigation.navigate('Drafts')}>
            <MaterialIcons name="description" size={16} color="#fff" style={{marginRight:6}}/>
            <Text style={styles.rowBtnText}>Offline Drafts</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.rowBtn, {backgroundColor: '#18bbe0'}]} onPress={()=>navigation.navigate('Voicebot')}>
            <MaterialIcons name="record-voice-over" size={16} color="#fff" style={{marginRight:6}}/>
            <Text style={styles.rowBtnText}>Voice Report</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Updates */}
        <View style={styles.recentCard}>
          <View style={styles.recentHeader}>
            <Text style={{fontWeight:'bold', fontSize:16}}>Recent Updates</Text>
            <TouchableOpacity onPress={()=>navigation.navigate('Track')}>
              <Text style={{color: '#2563eb'}}>View All</Text>
            </TouchableOpacity>
          </View>
          {recentUpdates.map(update=>{
            const statusStyle = getStatusStyle(update.status);
            return (
              <View key={update.id} style={styles.updateCard}>
                <View style={styles.updateTop}>
                  <Text style={{fontWeight:'600', flex:1}}>{update.title}</Text>
                  <Text style={[styles.statusBadge, {color: statusStyle.color, backgroundColor: statusStyle.bg}]}>{update.status}</Text>
                </View>
                <View style={styles.updateBottom}>
                  <View style={{flexDirection:'row', alignItems:'center'}}>
                    <Feather name="map-pin" size={12} color="#6b7280" />
                    <Text style={{marginLeft:4, fontSize:12, color:'#6b7280'}}>{update.location}</Text>
                  </View>
                  <View style={{flexDirection:'row', alignItems:'center'}}>
                    <Text style={{fontSize:12, fontWeight:'600', color: getPriorityColor(update.priority)}}>{update.priority}</Text>
                    <Text style={{fontSize:12, marginLeft:8, color:'#6b7280'}}>{update.time}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        {/* Emergency Notice */}
        <View style={styles.emergencyBox}>
          <View style={{flexDirection:'row', alignItems:'center', marginBottom:4}}>
            <MaterialIcons name="warning" size={20} color="#dc2626"/>
            <Text style={{fontWeight:'bold', color:'#dc2626', marginLeft:6}}>Emergency Reports</Text>
          </View>
          <Text style={{fontSize:12, color:'#b91c1c'}}>
            For life-threatening emergencies, call 112 immediately. This app is for civic infrastructure issues only.
          </Text>
        </View>

        {/* Helpline button */}
        <HelplineButton />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flexGrow:1, padding:16},
  welcomeBox: {alignItems:'center', marginBottom:20},
  welcomeText: {fontSize:22, fontWeight:'bold', color:'#1d4ed8'},
  welcomeSub: {color:'#6b7280', marginTop:4, fontSize:14},
  quickActions: {flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between', marginBottom:16},
  actionWrapper: {width:'48%', marginBottom:12, borderRadius:12, overflow:'hidden', elevation:3},
  actionCard: {padding:16, borderRadius:12, justifyContent:'center', alignItems:'center'},
  actionTitle: {color:'#fff', fontWeight:'700', fontSize:14, marginBottom:2, textAlign:'center'},
  actionSubtitle: {color:'#f0f9ff', fontSize:12, textAlign:'center'},
  rowButtons: {flexDirection:'row', justifyContent:'space-between', marginBottom:16},
  rowBtn: {flex:1, flexDirection:'row', justifyContent:'center', alignItems:'center', paddingVertical:10, borderRadius:8, marginHorizontal:4},
  rowBtnText: {color:'#fff', fontWeight:'700', fontSize:14},
  recentCard: {backgroundColor:'#f9fafb', padding:12, borderRadius:10, marginBottom:16},
  recentHeader: {flexDirection:'row', justifyContent:'space-between', marginBottom:8},
  updateCard: {backgroundColor:'#fff', padding:12, borderRadius:8, marginBottom:10, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2},
  updateTop: {flexDirection:'row', justifyContent:'space-between', marginBottom:6},
  statusBadge: {fontSize:12, fontWeight:'600', paddingHorizontal:8, paddingVertical:2, borderRadius:6},
  updateBottom: {flexDirection:'row', justifyContent:'space-between'},
  emergencyBox: {padding:12, borderWidth:1, borderRadius:8, marginBottom:16, backgroundColor:'#fee2e2', borderColor:'#fecaca'}
});
