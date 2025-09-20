// // // // // import React from 'react';
// // // // // import { View, Text, StyleSheet } from 'react-native';
// // // // // import Header from '../components/Header';

// // // // // export default function TrackProgress() {
// // // // //   return (
// // // // //     <View style={{flex:1, backgroundColor:'#fff'}}>
// // // // //       <Header title="Track Progress" />
// // // // //       <View style={styles.container}>
// // // // //         <Text>Track Progress Placeholder</Text>
// // // // //       </View>
// // // // //     </View>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   container:{flex:1, justifyContent:'center', alignItems:'center'}
// // // // // });



// // // // // import React, { useState } from 'react';
// // // // // import { View, Text, StyleSheet, ScrollView } from 'react-native';
// // // // // import Header from '../components/Header';
// // // // // import { AntDesign, MaterialIcons, Feather } from '@expo/vector-icons';
// // // // // import { COLORS } from '../utils/theme';

// // // // // export default function TrackProgressScreen({ navigation }) {
// // // // //   const [reports] = useState([
// // // // //     {
// // // // //       id: 1,
// // // // //       title: 'Pothole on MG Road',
// // // // //       location: 'MG Road, Sector 14',
// // // // //       priority: 'High',
// // // // //       status: 'In Progress',
// // // // //       submittedDate: '2024-01-15',
// // // // //       timeline: [
// // // // //         { stage: 'Reported', date: '2024-01-15 10:30 AM', completed: true },
// // // // //         { stage: 'Acknowledged', date: '2024-01-15 02:15 PM', completed: true },
// // // // //         { stage: 'Assigned', date: '2024-01-16 09:00 AM', completed: true },
// // // // //         { stage: 'In Progress', date: '2024-01-17 11:00 AM', completed: true },
// // // // //         { stage: 'Resolved', date: 'Expected: 2024-01-19', completed: false },
// // // // //       ],
// // // // //     },
// // // // //   ]);

// // // // //   const getStatusColor = (status) => {
// // // // //     switch (status) {
// // // // //       case 'Resolved': return COLORS.green;
// // // // //       case 'In Progress': return COLORS.orange;
// // // // //       case 'Assigned': return COLORS.blue;
// // // // //       default: return COLORS.gray;
// // // // //     }
// // // // //   };

// // // // //   const getPriorityColor = (priority) => {
// // // // //     switch (priority) {
// // // // //       case 'High': return COLORS.red;
// // // // //       case 'Medium': return COLORS.orange;
// // // // //       case 'Low': return COLORS.green;
// // // // //       default: return COLORS.gray;
// // // // //     }
// // // // //   };

// // // // //   const renderTimeline = (timeline) => {
// // // // //     return timeline.map((stage, index) => {
// // // // //       const icon = stage.completed 
// // // // //         ? <AntDesign name="checkcircle" size={16} color={COLORS.green} /> 
// // // // //         : <MaterialIcons name="schedule" size={16} color={COLORS.orange} />;
// // // // //       return (
// // // // //         <View key={index} style={styles.timelineRow}>
// // // // //           <View style={styles.timelineIcon}>
// // // // //             {icon}
// // // // //             {index < timeline.length - 1 && <View style={[styles.timelineLine, {backgroundColor: stage.completed ? COLORS.green : COLORS.gray}]} />}
// // // // //           </View>
// // // // //           <View style={{marginLeft:8, flex:1}}>
// // // // //             <View style={{flexDirection:'row', justifyContent:'space-between'}}>
// // // // //               <Text style={{fontWeight:'600', color: stage.completed ? COLORS.black : COLORS.gray}}>{stage.stage}</Text>
// // // // //               <Text style={{fontSize:10, color:COLORS.gray}}>{stage.date}</Text>
// // // // //             </View>
// // // // //           </View>
// // // // //         </View>
// // // // //       );
// // // // //     });
// // // // //   };

// // // // //   return (
// // // // //     <View style={{flex:1, backgroundColor:COLORS.white}}>
// // // // //       <Header title="Track Progress" />
// // // // //       <ScrollView contentContainerStyle={{padding:12}}>
// // // // //         {reports.map(report => {
// // // // //           const progressPercent = Math.round((report.timeline.filter(t => t.completed).length / report.timeline.length) * 100);
// // // // //           return (
// // // // //             <View key={report.id} style={styles.card}>
// // // // //               <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:6}}>
// // // // //                 <View style={{flex:1}}>
// // // // //                   <Text style={{fontWeight:'600', fontSize:14}}>{report.title}</Text>
// // // // //                   <View style={{flexDirection:'row', alignItems:'center', marginTop:2}}>
// // // // //                     <Feather name="map-pin" size={12} color={COLORS.gray} />
// // // // //                     <Text style={{marginLeft:4, fontSize:12, color:COLORS.gray}}>{report.location}</Text>
// // // // //                   </View>
// // // // //                 </View>
// // // // //                 <View style={{alignItems:'flex-end'}}>
// // // // //                   <Text style={{color:getStatusColor(report.status), fontWeight:'600'}}>{report.status}</Text>
// // // // //                   <Text style={{color:getPriorityColor(report.priority), fontSize:12}}>{report.priority} Priority</Text>
// // // // //                 </View>
// // // // //               </View>

// // // // //               {renderTimeline(report.timeline)}

// // // // //               <View style={{marginTop:8}}>
// // // // //                 <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:4}}>
// // // // //                   <Text style={{fontSize:10, color:COLORS.gray}}>Overall Progress</Text>
// // // // //                   <Text style={{fontSize:10, color:COLORS.gray}}>{progressPercent}%</Text>
// // // // //                 </View>
// // // // //                 <View style={{width:'100%', height:6, backgroundColor:'#eee', borderRadius:3}}>
// // // // //                   <View style={{width:`${progressPercent}%`, height:6, borderRadius:3, backgroundColor:COLORS.green}} />
// // // // //                 </View>
// // // // //               </View>
// // // // //             </View>
// // // // //           );
// // // // //         })}
// // // // //       </ScrollView>
// // // // //     </View>
// // // // //   );
// // // // // }

// // // // // const styles = StyleSheet.create({
// // // // //   card: {backgroundColor:'#fff', padding:12, borderRadius:10, marginBottom:12, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2},
// // // // //   timelineRow: {flexDirection:'row', marginBottom:10},
// // // // //   timelineIcon: {width:24, alignItems:'center', marginTop:2},
// // // // //   timelineLine: {width:2, flex:1, marginTop:4}
// // // // // });


// // // // import React, { useState } from 'react';
// // // // import { View, Text, StyleSheet, ScrollView } from 'react-native';
// // // // import Header from '../components/Header';
// // // // import { AntDesign, MaterialIcons, Feather } from '@expo/vector-icons';
// // // // import { COLORS } from '../utils/theme';

// // // // export default function TrackProgressScreen({ navigation }) {
// // // //   const [reports] = useState([
// // // //     {
// // // //       id: 1,
// // // //       title: 'Pothole on MG Road',
// // // //       location: 'MG Road, Sector 14',
// // // //       priority: 'High',
// // // //       status: 'In Progress',
// // // //       submittedDate: '2024-01-15',
// // // //       timeline: [
// // // //         { stage: 'Reported', date: '2024-01-15 10:30 AM', completed: true },
// // // //         { stage: 'Acknowledged', date: '2024-01-15 02:15 PM', completed: true },
// // // //         { stage: 'Assigned', date: '2024-01-16 09:00 AM', completed: true },
// // // //         { stage: 'In Progress', date: '2024-01-17 11:00 AM', completed: true },
// // // //         { stage: 'Resolved', date: 'Expected: 2024-01-19', completed: false },
// // // //       ],
// // // //     },
// // // //   ]);

// // // //   const getStatusColor = (status) => {
// // // //     switch (status) {
// // // //       case 'Resolved': return COLORS.green;
// // // //       case 'In Progress': return COLORS.orange;
// // // //       case 'Assigned': return COLORS.blue;
// // // //       default: return COLORS.gray;
// // // //     }
// // // //   };

// // // //   const getPriorityColor = (priority) => {
// // // //     switch (priority) {
// // // //       case 'High': return COLORS.red;
// // // //       case 'Medium': return COLORS.orange;
// // // //       case 'Low': return COLORS.green;
// // // //       default: return COLORS.gray;
// // // //     }
// // // //   };

// // // //   const renderTimeline = (timeline) => {
// // // //     return timeline.map((stage, index) => {
// // // //       const isLast = index === timeline.length - 1;
// // // //       return (
// // // //         <View key={index} style={styles.timelineRow}>
// // // //           <View style={styles.timelineIcon}>
// // // //             {stage.completed ? (
// // // //               <AntDesign name="checkcircleo" size={18} color={COLORS.green} />
// // // //             ) : (
// // // //               <MaterialIcons name="schedule" size={18} color={COLORS.orange} />
// // // //             )}
// // // //             {!isLast && (
// // // //               <View
// // // //                 style={[
// // // //                   styles.timelineLine,
// // // //                   { backgroundColor: stage.completed ? COLORS.green : COLORS.gray },
// // // //                 ]}
// // // //               />
// // // //             )}
// // // //           </View>
// // // //           <View style={{ marginLeft: 12, flex: 1 }}>
// // // //             <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
// // // //               <Text style={{ fontWeight: '600', color: stage.completed ? COLORS.black : COLORS.gray }}>
// // // //                 {stage.stage}
// // // //               </Text>
// // // //               <Text style={{ fontSize: 10, color: COLORS.gray }}>{stage.date}</Text>
// // // //             </View>
// // // //           </View>
// // // //         </View>
// // // //       );
// // // //     });
// // // //   };

// // // //   return (
// // // //     <View style={{ flex: 1, backgroundColor: COLORS.white }}>
// // // //       <Header title="Track Progress" />
// // // //       <ScrollView contentContainerStyle={{ padding: 16 }}>
// // // //         {reports.map((report) => {
// // // //           const completedStages = report.timeline.filter(t => t.completed).length;
// // // //           const progressPercent = Math.round((completedStages / report.timeline.length) * 100);

// // // //           return (
// // // //             <View key={report.id} style={styles.card}>
// // // //               {/* Report Header */}
// // // //               <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
// // // //                 <View style={{ flex: 1 }}>
// // // //                   <Text style={{ fontWeight: '700', fontSize: 16 }}>{report.title}</Text>
// // // //                   <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
// // // //                     <Feather name="map-pin" size={14} color={COLORS.gray} />
// // // //                     <Text style={{ marginLeft: 6, fontSize: 12, color: COLORS.gray }}>{report.location}</Text>
// // // //                   </View>
// // // //                 </View>
// // // //                 <View style={{ alignItems: 'flex-end' }}>
// // // //                   <Text style={{ fontWeight: '600', color: getStatusColor(report.status) }}>{report.status}</Text>
// // // //                   <Text style={{ fontSize: 12, color: getPriorityColor(report.priority) }}>{report.priority} Priority</Text>
// // // //                 </View>
// // // //               </View>

// // // //               {/* Timeline */}
// // // //               <View style={{ marginVertical: 8 }}>
// // // //                 {renderTimeline(report.timeline)}
// // // //               </View>

// // // //               {/* Overall Progress Bar */}
// // // //               <View style={{ marginTop: 12 }}>
// // // //                 <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
// // // //                   <Text style={{ fontSize: 10, color: COLORS.gray }}>Overall Progress</Text>
// // // //                   <Text style={{ fontSize: 10, color: COLORS.gray }}>{progressPercent}%</Text>
// // // //                 </View>
// // // //                 <View style={styles.progressBackground}>
// // // //                   <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
// // // //                 </View>
// // // //               </View>
// // // //             </View>
// // // //           );
// // // //         })}
// // // //       </ScrollView>
// // // //     </View>
// // // //   );
// // // // }

// // // // const styles = StyleSheet.create({
// // // //   card: {
// // // //     backgroundColor: '#fff',
// // // //     padding: 16,
// // // //     borderRadius: 12,
// // // //     marginBottom: 16,
// // // //     shadowColor: '#000',
// // // //     shadowOpacity: 0.05,
// // // //     shadowRadius: 6,
// // // //     elevation: 3,
// // // //   },
// // // //   timelineRow: {
// // // //     flexDirection: 'row',
// // // //     marginBottom: 12,
// // // //   },
// // // //   timelineIcon: {
// // // //     width: 24,
// // // //     alignItems: 'center',
// // // //     marginTop: 2,
// // // //   },
// // // //   timelineLine: {
// // // //     width: 2,
// // // //     flex: 1,
// // // //     marginTop: 2,
// // // //   },
// // // //   progressBackground: {
// // // //     width: '100%',
// // // //     height: 6,
// // // //     backgroundColor: '#eee',
// // // //     borderRadius: 3,
// // // //   },
// // // //   progressFill: {
// // // //     height: 6,
// // // //     borderRadius: 3,
// // // //     backgroundColor: COLORS.green,
// // // //   },
// // // // });


// // // import React, { useState } from 'react';
// // // import { View, Text, StyleSheet, ScrollView } from 'react-native';
// // // import Header from '../components/Header';
// // // import { MaterialIcons, Feather } from '@expo/vector-icons';
// // // import { COLORS } from '../utils/theme';

// // // export default function TrackProgressScreen({ navigation }) {
// // //   const [reports] = useState([
// // //     {
// // //       id: 1,
// // //       title: 'Pothole on MG Road',
// // //       location: 'MG Road, Sector 14',
// // //       priority: 'High',
// // //       status: 'In Progress',
// // //       submittedDate: '2024-01-15',
// // //       timeline: [
// // //         { stage: 'Reported', date: '2024-01-15 10:30 AM', completed: true },
// // //         { stage: 'Acknowledged', date: '2024-01-15 02:15 PM', completed: true },
// // //         { stage: 'Assigned', date: '2024-01-16 09:00 AM', completed: true },
// // //         { stage: 'In Progress', date: '2024-01-17 11:00 AM', completed: true },
// // //         { stage: 'Resolved', date: 'Expected: 2024-01-19', completed: false },
// // //       ],
// // //     },
// // //   ]);

// // //   const getStatusColor = (status) => {
// // //     switch (status) {
// // //       case 'Resolved': return COLORS.green;
// // //       case 'In Progress': return COLORS.orange;
// // //       case 'Assigned': return COLORS.blue;
// // //       default: return COLORS.gray;
// // //     }
// // //   };

// // //   const getPriorityColor = (priority) => {
// // //     switch (priority) {
// // //       case 'High': return COLORS.red;
// // //       case 'Medium': return COLORS.orange;
// // //       case 'Low': return COLORS.green;
// // //       default: return COLORS.gray;
// // //     }
// // //   };

// // //   const renderTimeline = (timeline) => {
// // //     return timeline.map((stage, index) => {
// // //       const icon = stage.completed
// // //         ? <MaterialIcons name="check-circle" size={18} color={COLORS.green} />
// // //         : <MaterialIcons name="schedule" size={18} color={COLORS.orange} />;
// // //       return (
// // //         <View key={index} style={styles.timelineRow}>
// // //           <View style={styles.timelineIcon}>
// // //             {icon}
// // //             {index < timeline.length - 1 && (
// // //               <View
// // //                 style={[
// // //                   styles.timelineLine,
// // //                   { backgroundColor: stage.completed ? COLORS.green : COLORS.gray },
// // //                 ]}
// // //               />
// // //             )}
// // //           </View>
// // //           <View style={styles.timelineContent}>
// // //             <View style={styles.timelineHeader}>
// // //               <Text style={[styles.stageText, { color: stage.completed ? COLORS.black : COLORS.gray }]}>
// // //                 {stage.stage}
// // //               </Text>
// // //               <Text style={styles.dateText}>{stage.date}</Text>
// // //             </View>
// // //           </View>
// // //         </View>
// // //       );
// // //     });
// // //   };

// // //   return (
// // //     <View style={{ flex: 1, backgroundColor: COLORS.white }}>
// // //       <Header title="Track Progress" />
// // //       <ScrollView contentContainerStyle={{ padding: 12 }}>
// // //         {reports.map(report => {
// // //           const completedCount = report.timeline.filter(t => t.completed).length;
// // //           const progressPercent = Math.round((completedCount / report.timeline.length) * 100);

// // //           return (
// // //             <View key={report.id} style={styles.card}>
// // //               {/* Header */}
// // //               <View style={styles.cardHeader}>
// // //                 <View style={{ flex: 1 }}>
// // //                   <Text style={styles.title}>{report.title}</Text>
// // //                   <View style={styles.locationRow}>
// // //                     <Feather name="map-pin" size={14} color={COLORS.gray} />
// // //                     <Text style={styles.locationText}>{report.location}</Text>
// // //                   </View>
// // //                 </View>
// // //                 <View style={styles.statusContainer}>
// // //                   <Text style={[styles.statusText, { color: getStatusColor(report.status) }]}>{report.status}</Text>
// // //                   <Text style={[styles.priorityText, { color: getPriorityColor(report.priority) }]}>{report.priority} Priority</Text>
// // //                 </View>
// // //               </View>

// // //               {/* Timeline */}
// // //               {renderTimeline(report.timeline)}

// // //               {/* Overall Progress */}
// // //               <View style={{ marginTop: 12 }}>
// // //                 <View style={styles.progressHeader}>
// // //                   <Text style={styles.progressLabel}>Overall Progress</Text>
// // //                   <Text style={styles.progressLabel}>{progressPercent}%</Text>
// // //                 </View>
// // //                 <View style={styles.progressBarBackground}>
// // //                   <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
// // //                 </View>
// // //               </View>
// // //             </View>
// // //           );
// // //         })}
// // //       </ScrollView>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   card: {
// // //     backgroundColor: '#fff',
// // //     padding: 14,
// // //     borderRadius: 12,
// // //     marginBottom: 14,
// // //     shadowColor: '#000',
// // //     shadowOpacity: 0.05,
// // //     shadowRadius: 6,
// // //     elevation: 3,
// // //   },
// // //   cardHeader: {
// // //     flexDirection: 'row',
// // //     justifyContent: 'space-between',
// // //     marginBottom: 10,
// // //   },
// // //   title: { fontWeight: '600', fontSize: 15, marginBottom: 2 },
// // //   locationRow: { flexDirection: 'row', alignItems: 'center' },
// // //   locationText: { fontSize: 12, color: COLORS.gray, marginLeft: 4 },
// // //   statusContainer: { alignItems: 'flex-end' },
// // //   statusText: { fontWeight: '600', fontSize: 13 },
// // //   priorityText: { fontSize: 12, marginTop: 2 },
// // //   timelineRow: { flexDirection: 'row', marginBottom: 12 },
// // //   timelineIcon: { width: 24, alignItems: 'center', marginTop: 2 },
// // //   timelineLine: { width: 2, flex: 1, marginTop: 4 },
// // //   timelineContent: { marginLeft: 10, flex: 1 },
// // //   timelineHeader: { flexDirection: 'row', justifyContent: 'space-between' },
// // //   stageText: { fontWeight: '500' },
// // //   dateText: { fontSize: 10, color: COLORS.gray },
// // //   progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
// // //   progressLabel: { fontSize: 10, color: COLORS.gray },
// // //   progressBarBackground: { width: '100%', height: 6, backgroundColor: '#eee', borderRadius: 3 },
// // //   progressBarFill: { height: 6, borderRadius: 3, backgroundColor: COLORS.green },
// // // });


// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, ScrollView } from 'react-native';
// // import Header from '../components/Header';
// // import { MaterialIcons, Feather } from '@expo/vector-icons';
// // import { COLORS } from '../utils/theme';

// // export default function TrackProgressScreen({ navigation }) {
// //   const [reports] = useState([
// //     {
// //       id: 1,
// //       title: 'Pothole on MG Road',
// //       location: 'MG Road, Sector 14',
// //       priority: 'High',
// //       status: 'In Progress',
// //       submittedDate: '2024-01-15',
// //       timeline: [
// //         { stage: 'Reported', date: '2024-01-15 10:30 AM', completed: true },
// //         { stage: 'Acknowledged', date: '2024-01-15 02:15 PM', completed: true },
// //         { stage: 'Assigned', date: '2024-01-16 09:00 AM', completed: true },
// //         { stage: 'In Progress', date: '2024-01-17 11:00 AM', completed: true },
// //         { stage: 'Resolved', date: 'Expected: 2024-01-19', completed: false },
// //       ],
// //     },
// //   ]);

// //   const getStatusColor = (status) => {
// //     switch (status) {
// //       case 'Resolved': return COLORS.green;
// //       case 'In Progress': return COLORS.orange;
// //       case 'Assigned': return COLORS.blue;
// //       default: return COLORS.gray;
// //     }
// //   };

// //   const getPriorityColor = (priority) => {
// //     switch (priority) {
// //       case 'High': return COLORS.red;
// //       case 'Medium': return COLORS.orange;
// //       case 'Low': return COLORS.green;
// //       default: return COLORS.gray;
// //     }
// //   };

// //   const renderTimeline = (timeline) => {
// //     return timeline.map((stage, index) => {
// //       const iconColor = stage.completed ? COLORS.green : stage.stage === 'In Progress' ? COLORS.orange : COLORS.gray;
// //       return (
// //         <View key={index} style={styles.timelineRow}>
// //           <View style={styles.timelineIconContainer}>
// //             <View style={[styles.timelineCircle, { backgroundColor: iconColor }]}/>
// //             {index < timeline.length - 1 && <View style={[styles.timelineLine, { backgroundColor: iconColor }]} />}
// //           </View>
// //           <View style={styles.timelineContent}>
// //             <Text style={[styles.stageText, { color: iconColor }]}>{stage.stage}</Text>
// //             <Text style={styles.dateText}>{stage.date}</Text>
// //           </View>
// //         </View>
// //       );
// //     });
// //   };

// //   return (
// //     <View style={{ flex: 1, backgroundColor: COLORS.white }}>
// //       <Header title="Track Progress" />
// //       <ScrollView contentContainerStyle={{ padding: 12 }}>
// //         {reports.map(report => {
// //           const completedCount = report.timeline.filter(t => t.completed).length;
// //           const progressPercent = Math.round((completedCount / report.timeline.length) * 100);

// //           return (
// //             <View key={report.id} style={styles.card}>
// //               {/* Header */}
// //               <View style={styles.cardHeader}>
// //                 <View style={{ flex: 1 }}>
// //                   <Text style={styles.title}>{report.title}</Text>
// //                   <View style={styles.locationRow}>
// //                     <Feather name="map-pin" size={14} color={COLORS.gray} />
// //                     <Text style={styles.locationText}>{report.location}</Text>
// //                   </View>
// //                 </View>
// //                 <View style={styles.badgeContainer}>
// //                   <Text style={[styles.statusBadge, { backgroundColor: getStatusColor(report.status) }]}>{report.status}</Text>
// //                   <Text style={[styles.priorityBadge, { backgroundColor: getPriorityColor(report.priority) }]}>{report.priority}</Text>
// //                 </View>
// //               </View>

// //               {/* Timeline */}
// //               {renderTimeline(report.timeline)}

// //               {/* Overall Progress */}
// //               <View style={{ marginTop: 16 }}>
// //                 <View style={styles.progressHeader}>
// //                   <Text style={styles.progressLabel}>Overall Progress</Text>
// //                   <Text style={styles.progressLabel}>{progressPercent}%</Text>
// //                 </View>
// //                 <View style={styles.progressBarBackground}>
// //                   <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
// //                 </View>
// //               </View>
// //             </View>
// //           );
// //         })}
// //       </ScrollView>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   card: {
// //     backgroundColor: '#fff',
// //     padding: 16,
// //     borderRadius: 14,
// //     marginBottom: 16,
// //     shadowColor: '#000',
// //     shadowOpacity: 0.08,
// //     shadowRadius: 8,
// //     elevation: 4,
// //   },
// //   cardHeader: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginBottom: 14,
// //   },
// //   title: { fontWeight: '700', fontSize: 16, marginBottom: 4 },
// //   locationRow: { flexDirection: 'row', alignItems: 'center' },
// //   locationText: { fontSize: 12, color: COLORS.gray, marginLeft: 4 },
// //   badgeContainer: { alignItems: 'flex-end' },
// //   statusBadge: { color: '#fff', fontWeight: '600', fontSize: 12, paddingVertical: 2, paddingHorizontal: 8, borderRadius: 12, marginBottom: 4 },
// //   priorityBadge: { color: '#fff', fontWeight: '600', fontSize: 12, paddingVertical: 2, paddingHorizontal: 8, borderRadius: 12 },
// //   timelineRow: { flexDirection: 'row', marginBottom: 16 },
// //   timelineIconContainer: { width: 24, alignItems: 'center' },
// //   timelineCircle: { width: 16, height: 16, borderRadius: 8 },
// //   timelineLine: { width: 2, flex: 1, marginTop: 2 },
// //   timelineContent: { marginLeft: 12, flex: 1 },
// //   stageText: { fontWeight: '600', fontSize: 14 },
// //   dateText: { fontSize: 10, color: COLORS.gray, marginTop: 2 },
// //   progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
// //   progressLabel: { fontSize: 12, color: COLORS.gray },
// //   progressBarBackground: { width: '100%', height: 8, backgroundColor: '#eee', borderRadius: 4 },
// //   progressBarFill: { height: 8, borderRadius: 4, backgroundColor: COLORS.green },
// // });


// import React, { useState } from 'react';
// import { View, Text, StyleSheet, ScrollView } from 'react-native';
// import Header from '../components/Header';
// import { MaterialIcons, Feather } from '@expo/vector-icons';
// import { COLORS } from '../utils/theme';

// export default function TrackProgressScreen({ navigation }) {
//   const [reports] = useState([
//     {
//       id: 1,
//       title: 'Pothole on MG Road',
//       location: 'MG Road, Sector 14',
//       priority: 'High',
//       status: 'In Progress',
//       submittedDate: '2024-01-15',
//       timeline: [
//         { stage: 'Reported', date: '2024-01-15 10:30 AM', completed: true },
//         { stage: 'Acknowledged', date: '2024-01-15 02:15 PM', completed: true },
//         { stage: 'Assigned', date: '2024-01-16 09:00 AM', completed: true },
//         { stage: 'In Progress', date: '2024-01-17 11:00 AM', completed: true },
//         { stage: 'Resolved', date: 'Expected: 2024-01-19', completed: false },
//       ],
//     },
//   ]);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'Resolved': return COLORS.green;
//       case 'In Progress': return COLORS.orange;
//       case 'Assigned': return COLORS.blue;
//       default: return COLORS.gray;
//     }
//   };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'High': return COLORS.red;
//       case 'Medium': return COLORS.orange;
//       case 'Low': return COLORS.green;
//       default: return COLORS.gray;
//     }
//   };

//   const renderTimeline = (timeline) => {
//     return timeline.map((stage, index) => {
//       const icon = stage.completed
//         ? <MaterialIcons name="check-circle" size={20} color={COLORS.green} />
//         : stage.stage === 'In Progress'
//           ? <MaterialIcons name="schedule" size={20} color={COLORS.orange} />
//           : <MaterialIcons name="radio-button-unchecked" size={20} color={COLORS.gray} />;

//       return (
//         <View key={index} style={styles.timelineRow}>
//           <View style={styles.timelineIconContainer}>
//             {icon}
//             {index < timeline.length - 1 && <View style={[styles.timelineLine, { backgroundColor: stage.completed ? COLORS.green : COLORS.gray }]} />}
//           </View>
//           <View style={styles.timelineContent}>
//             <View style={styles.timelineHeader}>
//               <Text style={[styles.stageText, { color: stage.completed ? COLORS.black : COLORS.gray }]}>{stage.stage}</Text>
//               <Text style={styles.dateText}>{stage.date}</Text>
//             </View>
//           </View>
//         </View>
//       );
//     });
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: COLORS.white }}>
//       <Header title="Track Progress" />
//       <ScrollView contentContainerStyle={{ padding: 16 }}>
//         {reports.map(report => {
//           const progressPercent = Math.round((report.timeline.filter(t => t.completed).length / report.timeline.length) * 100);
//           return (
//             <View key={report.id} style={styles.card}>
//               {/* Header */}
//               <View style={styles.headerRow}>
//                 <View style={{ flex: 1 }}>
//                   <Text style={styles.titleText}>{report.title}</Text>
//                   <View style={styles.locationRow}>
//                     <Feather name="map-pin" size={14} color={COLORS.gray} />
//                     <Text style={styles.locationText}>{report.location}</Text>
//                   </View>
//                 </View>
//                 <View style={{ alignItems: 'flex-end' }}>
//                   <Text style={{ color: getStatusColor(report.status), fontWeight: '600' }}>{report.status}</Text>
//                   <Text style={{ color: getPriorityColor(report.priority), fontSize: 12 }}>{report.priority} Priority</Text>
//                 </View>
//               </View>

//               {/* Timeline */}
//               {renderTimeline(report.timeline)}

//               {/* Progress Bar */}
//               <View style={{ marginTop: 12 }}>
//                 <View style={styles.progressHeader}>
//                   <Text style={styles.progressText}>Overall Progress</Text>
//                   <Text style={styles.progressText}>{progressPercent}%</Text>
//                 </View>
//                 <View style={styles.progressBar}>
//                   <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
//                 </View>
//               </View>
//             </View>
//           );
//         })}
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#fff',
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//   },
//   titleText: { fontWeight: '600', fontSize: 16, marginBottom: 4 },
//   locationRow: { flexDirection: 'row', alignItems: 'center' },
//   locationText: { marginLeft: 4, fontSize: 12, color: COLORS.gray },
//   timelineRow: { flexDirection: 'row', marginBottom: 12 },
//   timelineIconContainer: { width: 24, alignItems: 'center', marginTop: 2 },
//   timelineLine: { width: 2, flex: 1, marginTop: 2 },
//   timelineContent: { marginLeft: 12, flex: 1 },
//   timelineHeader: { flexDirection: 'row', justifyContent: 'space-between' },
//   stageText: { fontWeight: '600' },
//   dateText: { fontSize: 10, color: COLORS.gray },
//   progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
//   progressText: { fontSize: 10, color: COLORS.gray },
//   progressBar: { width: '100%', height: 6, backgroundColor: '#eee', borderRadius: 3 },
//   progressFill: { height: 6, borderRadius: 3, backgroundColor: COLORS.green },
// });


import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';
import { MaterialIcons, Feather, Entypo } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

export default function TrackProgressScreen({ navigation }) {
  const [caseDetails] = useState({
    id: '542332',
    title: 'Street light not working...',
    createdDate: '20-Jan-2022',
    eta: '24-Jan-2022',
    status: 'Submitted',
    criticalLevel: 'Severe',
    assignedTo: {
      name: 'Kumar Vasudha',
      role: 'Executive ER',
      avatar: null
    },
    location: {
      zone: '05',
      division: '51',
      address: 'Street 186 Yea Chalayaram Street, Yamalaram'
    },
    summary: 'Hey There, in my street some of the street lights are not working. The entire street looks dark, kindly consider it as priority and resolve ASAP.',
    timeline: [
      { stage: 'Submitted', completed: true, current: true },
      { stage: 'Reviewed', completed: false, current: false },
      { stage: 'InProgress', completed: false, current: false },
      { stage: 'Completed', completed: false, current: false },
    ]
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return COLORS.green;
      case 'InProgress': return COLORS.orange;
      case 'Reviewed': return COLORS.blue;
      case 'Submitted': return COLORS.purple || '#6366F1';
      default: return COLORS.gray;
    }
  };

  const getCriticalColor = (level) => {
    switch (level) {
      case 'Severe': return '#FF1744';
      case 'High': return COLORS.red;
      case 'Medium': return COLORS.orange;
      case 'Low': return COLORS.green;
      default: return COLORS.gray;
    }
  };

  const renderStatusTimeline = () => {
    return (
      <View style={styles.statusContainer}>
        <Text style={styles.sectionTitle}>STATUS</Text>
        <View style={styles.timelineContainer}>
          {caseDetails.timeline.map((stage, index) => (
            <View key={index} style={styles.timelineStep}>
              <View style={[
                styles.timelineCircle,
                {
                  backgroundColor: stage.completed 
                    ? getStatusColor(stage.stage) 
                    : stage.current 
                      ? getStatusColor(stage.stage)
                      : '#E0E0E0'
                }
              ]}>
                {stage.completed && (
                  <MaterialIcons name="check" size={12} color="white" />
                )}
              </View>
              <Text style={[
                styles.timelineLabel,
                { color: stage.completed || stage.current ? '#333' : '#999' }
              ]}>
                {stage.stage}
              </Text>
              {index < caseDetails.timeline.length - 1 && (
                <View style={[
                  styles.timelineConnector,
                  { backgroundColor: stage.completed ? getStatusColor(stage.stage) : '#E0E0E0' }
                ]} />
              )}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Custom Header with gradient background */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <MaterialIcons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>View Case</Text>
          <TouchableOpacity>
            <Entypo name="dots-three-vertical" size={20} color="white" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.caseHeader}>
          <Text style={styles.caseId}>CASE ID: {caseDetails.id}</Text>
          <Text style={styles.caseTitle}>{caseDetails.title}</Text>
          
          <View style={styles.caseMetaRow}>
            <View>
              <Text style={styles.metaLabel}>Created on</Text>
              <Text style={styles.metaValue}>{caseDetails.createdDate}</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Appx. ETA</Text>
              <Text style={styles.metaValue}>{caseDetails.eta}</Text>
            </View>
            <View>
              <Text style={styles.metaLabel}>Status</Text>
              <Text style={styles.metaValue}>{caseDetails.status}</Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView style={styles.contentContainer}>
        {/* Status Timeline */}
        {renderStatusTimeline()}

        {/* Critical Level and Assigned To */}
        <View style={styles.detailsRow}>
          <View style={styles.criticalSection}>
            <Text style={styles.sectionTitle}>CRITICAL LEVEL</Text>
            <View style={styles.criticalBadge}>
              <Text style={[styles.criticalText, { color: getCriticalColor(caseDetails.criticalLevel) }]}>
                {caseDetails.criticalLevel}
              </Text>
              <View style={[styles.criticalIndicator, { backgroundColor: getCriticalColor(caseDetails.criticalLevel) }]}>
                <Text style={styles.criticalIcon}>!</Text>
              </View>
            </View>
          </View>

          <View style={styles.assignedSection}>
            <Text style={styles.sectionTitle}>ASSIGNED TO:</Text>
            <View style={styles.assignedUser}>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarText}>KV</Text>
              </View>
              <View>
                <Text style={styles.userName}>{caseDetails.assignedTo.name}</Text>
                <Text style={styles.userRole}>{caseDetails.assignedTo.role}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Location */}
        <View style={styles.locationContainer}>
          <Text style={styles.sectionTitle}>LOCATION</Text>
          <View style={styles.locationCard}>
            <View style={styles.locationLeft}>
              <Text style={styles.zoneText}>ZONE</Text>
              <Text style={styles.zoneNumber}>{caseDetails.location.zone}</Text>
            </View>
            <View style={styles.locationMiddle}>
              <Text style={styles.divisionText}>DIV</Text>
              <Text style={styles.divisionNumber}>{caseDetails.location.division}</Text>
            </View>
            <View style={styles.locationRight}>
              <Text style={styles.addressLabel}>ADDRESS</Text>
              <Text style={styles.addressText}>{caseDetails.location.address}</Text>
            </View>
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryContainer}>
          <Text style={styles.sectionTitle}>SUMMARY:</Text>
          <Text style={styles.summaryText}>{caseDetails.summary}</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="photo-camera" size={24} color="#6366F1" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MaterialIcons name="mic" size={24} color="#6366F1" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.sendButton]}>
            <MaterialIcons name="send" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  headerContainer: {
    backgroundColor: '#6366F1',
    paddingTop: 44,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  caseHeader: {
    alignItems: 'flex-start',
  },
  caseId: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginBottom: 4,
  },
  caseTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  caseMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  metaLabel: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    marginBottom: 2,
  },
  metaValue: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  contentContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  statusContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666',
    marginBottom: 16,
    letterSpacing: 0.5,
  },
  timelineContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'relative',
  },
  timelineStep: {
    alignItems: 'center',
    flex: 1,
  },
  timelineCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  timelineLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  timelineConnector: {
    position: 'absolute',
    top: 10,
    height: 2,
    left: '50%',
    right: '-50%',
    zIndex: -1,
  },
  detailsRow: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
  },
  criticalSection: {
    flex: 1,
    marginRight: 20,
  },
  criticalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  criticalText: {
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  criticalIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  criticalIcon: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  assignedSection: {
    flex: 1,
  },
  assignedUser: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  userName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  userRole: {
    fontSize: 12,
    color: '#666',
  },
  locationContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  locationCard: {
    backgroundColor: '#6366F1',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
  },
  locationLeft: {
    marginRight: 16,
    alignItems: 'center',
  },
  zoneText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginBottom: 4,
  },
  zoneNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  locationMiddle: {
    marginRight: 16,
    alignItems: 'center',
  },
  divisionText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginBottom: 4,
  },
  divisionNumber: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  locationRight: {
    flex: 1,
  },
  addressLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
    marginBottom: 4,
  },
  addressText: {
    color: 'white',
    fontSize: 12,
    lineHeight: 16,
  },
  summaryContainer: {
    padding: 20,
    backgroundColor: 'white',
  },
  summaryText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  sendButton: {
    backgroundColor: '#6366F1',
  },
});