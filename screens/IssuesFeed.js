// // // import React from 'react';
// // // import { View, Text, StyleSheet } from 'react-native';
// // // import Header from '../components/Header';

// // // export default function IssuesFeed() {
// // //   return (
// // //     <View style={{flex:1, backgroundColor:'#fff'}}>
// // //       <Header title="Nearby Issues" />
// // //       <View style={styles.container}>
// // //         <Text>Issues Feed Placeholder</Text>
// // //       </View>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container:{flex:1, justifyContent:'center', alignItems:'center'}
// // // });


// // import React, { useState } from 'react';
// // import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, Image } from 'react-native';
// // import { MaterialIcons, FontAwesome, Feather } from '@expo/vector-icons';
// // import Header from '../components/Header';
// // import { COLORS } from '../utils/theme';

// // export default function IssuesFeed({ navigation }) {
// //   const [selectedFilter, setSelectedFilter] = useState('all');

// //   const issues = [
// //     {
// //       id: 1,
// //       title: "Large Pothole Blocking Traffic",
// //       description: "Deep pothole causing vehicle damage and traffic jams during peak hours",
// //       location: "MG Road, Sector 14",
// //       distance: "0.2",
// //       category: "Road & Transportation",
// //       priority: "High",
// //       status: "In Progress",
// //       timestamp: "2 hours ago",
// //       likes: 45,
// //       comments: 12,
// //       duplicateCount: 8,
// //       image: null
// //     },
// //     {
// //       id: 2,
// //       title: "Street Light Not Working",
// //       description: "Multiple street lights are out, making the area unsafe at night",
// //       location: "Park Street, Sector 18",
// //       distance: "0.5",
// //       category: "Street Lighting",
// //       priority: "Medium",
// //       status: "Assigned",
// //       timestamp: "1 day ago",
// //       likes: 23,
// //       comments: 7,
// //       duplicateCount: 3
// //     },
// //     {
// //       id: 3,
// //       title: "Water Pipe Leakage",
// //       description: "Continuous water leakage creating waterlogging and wastage",
// //       location: "Main Road, Sector 12",
// //       distance: "0.8",
// //       category: "Water Supply",
// //       priority: "High",
// //       status: "Resolved",
// //       timestamp: "3 days ago",
// //       likes: 67,
// //       comments: 15,
// //       duplicateCount: 12
// //     }
// //   ];

// //   const filters = [
// //     { id: 'all', label: 'All Issues', count: issues.length },
// //     { id: 'high', label: 'High Priority', count: issues.filter(i => i.priority === 'High').length },
// //     { id: 'recent', label: 'Recent', count: issues.filter(i => i.timestamp.includes('hour')).length },
// //     { id: 'nearby', label: '< 1 km', count: issues.filter(i => parseFloat(i.distance) < 1).length }
// //   ];

// //   const filteredIssues = issues.filter(issue => {
// //     switch(selectedFilter){
// //       case 'high': return issue.priority === 'High';
// //       case 'recent': return issue.timestamp.includes('hour');
// //       case 'nearby': return parseFloat(issue.distance) < 1;
// //       default: return true;
// //     }
// //   });

// //   const getStatusColor = (status) => {
// //     switch(status){
// //       case 'Resolved': return { color: COLORS.green };
// //       case 'In Progress': return { color: COLORS.orange };
// //       case 'Assigned': return { color: COLORS.blue };
// //       case 'Acknowledged': return { color: COLORS.gray };
// //       default: return { color: COLORS.red };
// //     }
// //   };

// //   const getPriorityColor = (priority) => {
// //     switch(priority){
// //       case 'High': return { color: COLORS.red };
// //       case 'Medium': return { color: COLORS.orange };
// //       case 'Low': return { color: COLORS.green };
// //       default: return { color: COLORS.gray };
// //     }
// //   };

// //   const renderIssue = ({ item }) => (
// //     <View style={styles.issueCard}>
// //       {/* Header */}
// //       <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:6}}>
// //         <View style={{flex:1}}>
// //           <View style={{flexDirection:'row', alignItems:'center', marginBottom:4}}>
// //             <Text style={{fontWeight:'600', fontSize:14}}>{item.title}</Text>
// //             {item.duplicateCount > 1 && (
// //               <Text style={{marginLeft:6, fontSize:10, color:COLORS.blue}}>+{item.duplicateCount} similar</Text>
// //             )}
// //           </View>
// //           <View style={{flexDirection:'row', alignItems:'center', marginBottom:2}}>
// //             <Feather name="map-pin" size={12} color={COLORS.gray}/>
// //             <Text style={{marginLeft:4, fontSize:12, color:COLORS.gray}}>{item.location} • {item.distance} km away</Text>
// //           </View>
// //         </View>
// //         <View style={{alignItems:'flex-end'}}>
// //           <Text style={[{fontSize:12, fontWeight:'600'}, getStatusColor(item.status)]}>{item.status}</Text>
// //           <View style={{flexDirection:'row', alignItems:'center', marginTop:2}}>
// //             <MaterialIcons name="priority-high" size={12} style={{marginRight:2}} color={getPriorityColor(item.priority).color}/>
// //             <Text style={{fontSize:12, color:getPriorityColor(item.priority).color}}>{item.priority}</Text>
// //           </View>
// //         </View>
// //       </View>

// //       {/* Description */}
// //       <Text style={{fontSize:12, color:COLORS.black, marginBottom:6}}>{item.description}</Text>

// //       {/* Meta */}
// //       <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:4}}>
// //         <View style={{flexDirection:'row'}}>
// //           <TouchableOpacity style={{flexDirection:'row', alignItems:'center', marginRight:12}}>
// //             <MaterialIcons name="thumb-up" size={14} color={COLORS.gray}/>
// //             <Text style={{fontSize:12, marginLeft:2, color:COLORS.gray}}>{item.likes}</Text>
// //           </TouchableOpacity>
// //           <TouchableOpacity style={{flexDirection:'row', alignItems:'center'}}>
// //             <MaterialIcons name="comment" size={14} color={COLORS.gray}/>
// //             <Text style={{fontSize:12, marginLeft:2, color:COLORS.gray}}>{item.comments}</Text>
// //           </TouchableOpacity>
// //         </View>
// //         <View style={{flexDirection:'row', alignItems:'center'}}>
// //           <MaterialIcons name="access-time" size={12} color={COLORS.gray}/>
// //           <Text style={{fontSize:10, marginLeft:2, color:COLORS.gray}}>{item.timestamp}</Text>
// //         </View>
// //       </View>

// //       {/* Progress bar */}
// //       {item.status === 'In Progress' && (
// //         <View style={{marginTop:4}}>
// //           <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:2}}>
// //             <Text style={{fontSize:10, color:COLORS.gray}}>Progress</Text>
// //             <Text style={{fontSize:10, color:COLORS.gray}}>65%</Text>
// //           </View>
// //           <View style={{backgroundColor:COLORS.gray + '30', height:4, borderRadius:4}}>
// //             <View style={{width:'65%', backgroundColor:COLORS.blue, height:4, borderRadius:4}}/>
// //           </View>
// //         </View>
// //       )}
// //     </View>
// //   );

// //   return (
// //     <View style={{flex:1, backgroundColor:COLORS.white}}>
// //       <Header title="Nearby Issues"/>
// //       <ScrollView contentContainerStyle={styles.container}>
// //         {/* Filters */}
// //         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:12}}>
// //           {filters.map(f => (
// //             <TouchableOpacity key={f.id} style={[styles.filterBtn, selectedFilter===f.id && {backgroundColor:COLORS.saffron}]} onPress={()=>setSelectedFilter(f.id)}>
// //               <Text style={{color:selectedFilter===f.id?COLORS.white:COLORS.black, fontSize:12}}>{f.label} ({f.count})</Text>
// //             </TouchableOpacity>
// //           ))}
// //         </ScrollView>

// //         {/* Issues List */}
// //         <FlatList
// //           data={filteredIssues}
// //           renderItem={renderIssue}
// //           keyExtractor={item => item.id.toString()}
// //           contentContainerStyle={{paddingBottom:20}}
// //         />
// //       </ScrollView>
// //     </View>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container:{padding:12},
// //   filterBtn:{paddingVertical:6, paddingHorizontal:12, borderRadius:12, backgroundColor:'#f0f0f0', marginRight:8},
// //   issueCard:{backgroundColor:'#fff', padding:10, borderRadius:10, marginBottom:10, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:4, elevation:2},
// // });


// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, Image } from 'react-native';
// import { MaterialIcons, Feather } from '@expo/vector-icons';
// import Header from '../components/Header';
// import { COLORS } from '../utils/theme';

// export default function IssuesFeed({ navigation }) {
//   const [selectedFilter, setSelectedFilter] = useState('all');

//   const issues = [
//     {
//       id: 1,
//       title: "Large Pothole Blocking Traffic",
//       description: "Deep pothole causing vehicle damage and traffic jams during peak hours",
//       location: "MG Road, Sector 14",
//       distance: "0.2",
//       category: "Road & Transportation",
//       priority: "High",
//       status: "In Progress",
//       timestamp: "2 hours ago",
//       likes: 45,
//       comments: 12,
//       duplicateCount: 8,
//       image: null
//     },
//     {
//       id: 2,
//       title: "Street Light Not Working",
//       description: "Multiple street lights are out, making the area unsafe at night",
//       location: "Park Street, Sector 18",
//       distance: "0.5",
//       category: "Street Lighting",
//       priority: "Medium",
//       status: "Assigned",
//       timestamp: "1 day ago",
//       likes: 23,
//       comments: 7,
//       duplicateCount: 3
//     },
//     {
//       id: 3,
//       title: "Water Pipe Leakage",
//       description: "Continuous water leakage creating waterlogging and wastage",
//       location: "Main Road, Sector 12",
//       distance: "0.8",
//       category: "Water Supply",
//       priority: "High",
//       status: "Resolved",
//       timestamp: "3 days ago",
//       likes: 67,
//       comments: 15,
//       duplicateCount: 12
//     }
//   ];

//   const filters = [
//     { id: 'all', label: 'All Issues', count: issues.length },
//     { id: 'high', label: 'High Priority', count: issues.filter(i => i.priority === 'High').length },
//     { id: 'recent', label: 'Recent', count: issues.filter(i => i.timestamp.includes('hour')).length },
//     { id: 'nearby', label: '< 1 km', count: issues.filter(i => parseFloat(i.distance) < 1).length }
//   ];

//   const filteredIssues = issues.filter(issue => {
//     switch(selectedFilter){
//       case 'high': return issue.priority === 'High';
//       case 'recent': return issue.timestamp.includes('hour');
//       case 'nearby': return parseFloat(issue.distance) < 1;
//       default: return true;
//     }
//   });

//   const getStatusColor = (status) => {
//     switch(status){
//       case 'Resolved': return COLORS.green;
//       case 'In Progress': return COLORS.orange;
//       case 'Assigned': return COLORS.blue;
//       default: return COLORS.gray;
//     }
//   };

//   const getPriorityColor = (priority) => {
//     switch(priority){
//       case 'High': return COLORS.red;
//       case 'Medium': return COLORS.orange;
//       case 'Low': return COLORS.green;
//       default: return COLORS.gray;
//     }
//   };

//   const renderIssue = ({ item }) => (
//     <TouchableOpacity style={styles.issueCard} onPress={() => navigation.navigate('Track', { issueId: item.id })}>
//       {/* Issue Header */}
//       <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:6}}>
//         <View style={{flex:1}}>
//           <Text style={{fontWeight:'600', fontSize:14}}>{item.title}</Text>
//           <View style={{flexDirection:'row', alignItems:'center', marginTop:4}}>
//             <Feather name="map-pin" size={12} color={COLORS.gray}/>
//             <Text style={{marginLeft:4, fontSize:12, color:COLORS.gray}}>{item.location} • {item.distance} km</Text>
//           </View>
//         </View>
//         <View style={{alignItems:'flex-end'}}>
//           <Text style={{fontSize:12, fontWeight:'600', color: getStatusColor(item.status)}}>{item.status}</Text>
//           <View style={{flexDirection:'row', alignItems:'center', marginTop:2}}>
//             <MaterialIcons name="priority-high" size={12} color={getPriorityColor(item.priority)}/>
//             <Text style={{fontSize:12, color:getPriorityColor(item.priority), marginLeft:2}}>{item.priority}</Text>
//           </View>
//         </View>
//       </View>

//       {/* Description */}
//       <Text style={{fontSize:12, color:COLORS.black, marginBottom:6}}>{item.description}</Text>

//       {/* Meta */}
//       <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
//         <View style={{flexDirection:'row'}}>
//           <View style={{flexDirection:'row', alignItems:'center', marginRight:12}}>
//             <MaterialIcons name="thumb-up" size={14} color={COLORS.gray}/>
//             <Text style={{fontSize:12, marginLeft:2, color:COLORS.gray}}>{item.likes}</Text>
//           </View>
//           <View style={{flexDirection:'row', alignItems:'center'}}>
//             <MaterialIcons name="comment" size={14} color={COLORS.gray}/>
//             <Text style={{fontSize:12, marginLeft:2, color:COLORS.gray}}>{item.comments}</Text>
//           </View>
//         </View>
//         <View style={{flexDirection:'row', alignItems:'center'}}>
//           <MaterialIcons name="access-time" size={12} color={COLORS.gray}/>
//           <Text style={{fontSize:10, marginLeft:2, color:COLORS.gray}}>{item.timestamp}</Text>
//         </View>
//       </View>

//       {/* Progress Bar */}
//       {item.status === 'In Progress' && (
//         <View style={{marginTop:6}}>
//           <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:2}}>
//             <Text style={{fontSize:10, color:COLORS.gray}}>Progress</Text>
//             <Text style={{fontSize:10, color:COLORS.gray}}>65%</Text>
//           </View>
//           <View style={{backgroundColor:COLORS.gray + '30', height:4, borderRadius:4}}>
//             <View style={{width:'65%', backgroundColor:COLORS.blue, height:4, borderRadius:4}}/>
//           </View>
//         </View>
//       )}
//     </TouchableOpacity>
//   );

//   return (
//     <View style={{flex:1, backgroundColor:COLORS.white}}>
//       <Header title="Nearby Issues"/>
//       <ScrollView contentContainerStyle={{padding:12}}>
//         {/* Filters */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{marginBottom:12}}>
//           {filters.map(f => (
//             <TouchableOpacity key={f.id} style={[styles.filterBtn, selectedFilter===f.id && {backgroundColor:COLORS.saffron}]} onPress={()=>setSelectedFilter(f.id)}>
//               <Text style={{color:selectedFilter===f.id?COLORS.white:COLORS.black, fontSize:12}}>{f.label} ({f.count})</Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {/* Issues List */}
//         <FlatList
//           data={filteredIssues}
//           renderItem={renderIssue}
//           keyExtractor={item => item.id.toString()}
//           contentContainerStyle={{paddingBottom:20}}
//         />
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   filterBtn:{paddingVertical:6, paddingHorizontal:12, borderRadius:12, backgroundColor:'#f0f0f0', marginRight:8},
//   issueCard:{backgroundColor:'#fff', padding:12, borderRadius:12, marginBottom:12, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:6, elevation:2},
// });


import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { MaterialIcons, Feather } from '@expo/vector-icons';
import Header from '../components/Header';
import { COLORS } from '../utils/theme';

export default function IssuesFeed({ navigation }) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const issues = [
    {
      id: 1,
      title: "Large Pothole Blocking Traffic",
      description: "Deep pothole causing vehicle damage and traffic jams during peak hours",
      location: "MG Road, Sector 14",
      distance: "0.2",
      category: "Road & Transportation",
      priority: "High",
      status: "In Progress",
      timestamp: "2 hours ago",
      likes: 45,
      comments: 12,
      duplicateCount: 8,
    },
    {
      id: 2,
      title: "Street Light Not Working",
      description: "Multiple street lights are out, making the area unsafe at night",
      location: "Park Street, Sector 18",
      distance: "0.5",
      category: "Street Lighting",
      priority: "Medium",
      status: "Assigned",
      timestamp: "1 day ago",
      likes: 23,
      comments: 7,
      duplicateCount: 3,
    },
    {
      id: 3,
      title: "Water Pipe Leakage",
      description: "Continuous water leakage creating waterlogging and wastage",
      location: "Main Road, Sector 12",
      distance: "0.8",
      category: "Water Supply",
      priority: "High",
      status: "Resolved",
      timestamp: "3 days ago",
      likes: 67,
      comments: 15,
      duplicateCount: 12,
    }
  ];

  const filters = [
    { id: 'all', label: 'All Issues', count: issues.length },
    { id: 'high', label: 'High Priority', count: issues.filter(i => i.priority === 'High').length },
    { id: 'recent', label: 'Recent', count: issues.filter(i => i.timestamp.includes('hour')).length },
    { id: 'nearby', label: '< 1 km', count: issues.filter(i => parseFloat(i.distance) < 1).length }
  ];

  const filteredIssues = issues.filter(issue => {
    switch(selectedFilter){
      case 'high': return issue.priority === 'High';
      case 'recent': return issue.timestamp.includes('hour');
      case 'nearby': return parseFloat(issue.distance) < 1;
      default: return true;
    }
  });

  const getStatusColor = (status) => {
    switch(status){
      case 'Resolved': return COLORS.green;
      case 'In Progress': return COLORS.orange;
      case 'Assigned': return COLORS.blue;
      default: return COLORS.gray;
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority){
      case 'High': return COLORS.red;
      case 'Medium': return COLORS.orange;
      case 'Low': return COLORS.green;
      default: return COLORS.gray;
    }
  };

  const renderIssue = ({ item }) => (
    <TouchableOpacity style={styles.issueCard} onPress={() => navigation.navigate('Track', { issueId: item.id })}>
      <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:6}}>
        <View style={{flex:1}}>
          <Text style={{fontWeight:'600', fontSize:14}}>{item.title}</Text>
          <View style={{flexDirection:'row', alignItems:'center', marginTop:4}}>
            <Feather name="map-pin" size={12} color={COLORS.gray}/>
            <Text style={{marginLeft:4, fontSize:12, color:COLORS.gray}}>
              {item.location} • {item.distance} km
            </Text>
          </View>
        </View>
        <View style={{alignItems:'flex-end'}}>
          <Text style={{fontSize:12, fontWeight:'600', color: getStatusColor(item.status)}}>{item.status}</Text>
          <View style={{flexDirection:'row', alignItems:'center', marginTop:2}}>
            <MaterialIcons name="priority-high" size={12} color={getPriorityColor(item.priority)}/>
            <Text style={{fontSize:12, color:getPriorityColor(item.priority), marginLeft:2}}>{item.priority}</Text>
          </View>
        </View>
      </View>

      <Text style={{fontSize:12, color:COLORS.black, marginBottom:6}}>{item.description}</Text>

      <View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
        <View style={{flexDirection:'row'}}>
          <View style={{flexDirection:'row', alignItems:'center', marginRight:12}}>
            <MaterialIcons name="thumb-up" size={14} color={COLORS.gray}/>
            <Text style={{fontSize:12, marginLeft:2, color:COLORS.gray}}>{item.likes}</Text>
          </View>
          <View style={{flexDirection:'row', alignItems:'center'}}>
            <MaterialIcons name="comment" size={14} color={COLORS.gray}/>
            <Text style={{fontSize:12, marginLeft:2, color:COLORS.gray}}>{item.comments}</Text>
          </View>
        </View>
        <View style={{flexDirection:'row', alignItems:'center'}}>
          <MaterialIcons name="access-time" size={12} color={COLORS.gray}/>
          <Text style={{fontSize:10, marginLeft:2, color:COLORS.gray}}>{item.timestamp}</Text>
        </View>
      </View>

      {item.status === 'In Progress' && (
        <View style={{marginTop:6}}>
          <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:2}}>
            <Text style={{fontSize:10, color:COLORS.gray}}>Progress</Text>
            <Text style={{fontSize:10, color:COLORS.gray}}>65%</Text>
          </View>
          <View style={{backgroundColor:COLORS.gray + '30', height:4, borderRadius:4}}>
            <View style={{width:'65%', backgroundColor:COLORS.blue, height:4, borderRadius:4}}/>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={{flex:1, backgroundColor:COLORS.white}}>
      <Header title="Nearby Issues"/>
      {/* Filters */}
      <View style={{padding:12}}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filters}
          keyExtractor={f => f.id}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={[styles.filterBtn, selectedFilter===item.id && {backgroundColor:COLORS.saffron}]}
              onPress={()=>setSelectedFilter(item.id)}
            >
              <Text style={{color:selectedFilter===item.id?COLORS.white:COLORS.black, fontSize:12}}>
                {item.label} ({item.count})
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Issues List */}
      <FlatList
        data={filteredIssues}
        renderItem={renderIssue}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{paddingHorizontal:12, paddingBottom:20}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filterBtn:{paddingVertical:6, paddingHorizontal:12, borderRadius:12, backgroundColor:'#f0f0f0', marginRight:8},
  issueCard:{backgroundColor:'#fff', padding:12, borderRadius:12, marginBottom:12, shadowColor:'#000', shadowOpacity:0.05, shadowRadius:6, elevation:2},
});
