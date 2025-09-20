// import React from 'react';
// import { View, Text, StyleSheet } from 'react-native';
// import Header from '../components/Header';

// export default function OfflineDrafts() {
//   return (
//     <View style={{flex:1, backgroundColor:'#fff'}}>
//       <Header title="Offline Drafts" />
//       <View style={styles.container}>
//         <Text>Offline Drafts Placeholder</Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container:{flex:1, justifyContent:'center', alignItems:'center'}
// });


// import React, { useState } from 'react';
// import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
// import Header from '../components/Header';
// import { MaterialIcons, Feather, Entypo } from '@expo/vector-icons';
// import { COLORS } from '../utils/theme';

// export default function OfflineDrafts({ navigation }) {
//   const [drafts, setDrafts] = useState([
//     {
//       id: 1,
//       title: 'Broken Street Light',
//       location: 'Park Street, Sector 18',
//       priority: 'Medium',
//       savedDate: '2025-09-19',
//     },
//     {
//       id: 2,
//       title: 'Water Leakage',
//       location: 'Main Road, Sector 12',
//       priority: 'High',
//       savedDate: '2025-09-20',
//     },
//   ]);

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case 'High': return COLORS.red;
//       case 'Medium': return COLORS.orange;
//       case 'Low': return COLORS.green;
//       default: return COLORS.gray;
//     }
//   };

//   const submitDraft = (draft) => {
//     alert(`"${draft.title}" submitted successfully!`);
//     setDrafts(drafts.filter(d => d.id !== draft.id));
//   };

//   const deleteDraft = (draft) => {
//     setDrafts(drafts.filter(d => d.id !== draft.id));
//   };

//   const renderDraft = ({ item }) => (
//     <View style={styles.card}>
//       {/* Offline Indicator */}
//       <View style={styles.offlineBadge}>
//         <Entypo name="controller-record" size={10} color={COLORS.orange} />
//         <Text style={styles.offlineText}>Offline</Text>
//       </View>

//       {/* Header */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
//         <View style={{ flex: 1 }}>
//           <Text style={styles.titleText}>{item.title}</Text>
//           <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
//             <Feather name="map-pin" size={12} color={COLORS.gray} />
//             <Text style={{ marginLeft: 4, fontSize: 12, color: COLORS.gray }}>{item.location}</Text>
//           </View>
//         </View>
//         <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
//           <Text style={{ color: '#fff', fontSize: 10 }}>{item.priority}</Text>
//         </View>
//       </View>

//       <Text style={{ fontSize: 10, color: COLORS.gray }}>Saved: {item.savedDate}</Text>

//       {/* Buttons */}
//       <View style={{ flexDirection: 'row', marginTop: 12 }}>
//         <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.green }]} onPress={() => submitDraft(item)}>
//           <MaterialIcons name="cloud-upload" size={16} color="white" />
//           <Text style={styles.btnText}>Submit</Text>
//         </TouchableOpacity>
//         <TouchableOpacity style={[styles.btn, { backgroundColor: COLORS.red, marginLeft: 8 }]} onPress={() => deleteDraft(item)}>
//           <MaterialIcons name="delete" size={16} color="white" />
//           <Text style={styles.btnText}>Delete</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   return (
//     <View style={{ flex: 1, backgroundColor: COLORS.white }}>
//       <Header title="Offline Drafts" />
//       {drafts.length === 0 ? (
//         <View style={styles.emptyContainer}>
//           <Text style={{ color: COLORS.gray }}>No drafts saved offline.</Text>
//         </View>
//       ) : (
//         <FlatList
//           data={drafts}
//           renderItem={renderDraft}
//           keyExtractor={item => item.id.toString()}
//           contentContainerStyle={{ padding: 12 }}
//         />
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: '#fff',
//     padding: 14,
//     borderRadius: 14,
//     marginBottom: 14,
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   titleText: { fontWeight: '600', fontSize: 14, marginBottom: 4, color: COLORS.black },
//   priorityBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 10,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   offlineBadge: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
//   offlineText: { fontSize: 10, color: COLORS.orange, marginLeft: 4 },
//   emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
//   btn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 6,
//     paddingHorizontal: 14,
//     borderRadius: 10,
//   },
//   btnText: { color: 'white', fontSize: 12, marginLeft: 4 },
// });


import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import { MaterialIcons, Feather, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { COLORS } from '../utils/theme';

export default function OfflineDrafts({ navigation }) {
  const [drafts, setDrafts] = useState([
    {
      id: 1,
      title: 'Broken Street Light',
      location: 'Park Street, Sector 18',
      category: 'Street Lighting',
      priority: 'Medium',
      savedDate: '2025-09-19',
      description: 'Multiple street lights not working causing safety concerns',
      hasPhoto: true,
      hasAudio: false,
    },
    {
      id: 2,
      title: 'Water Leakage',
      location: 'Main Road, Sector 12', 
      category: 'Water Supply',
      priority: 'High',
      savedDate: '2025-09-20',
      description: 'Major water pipe burst flooding the street',
      hasPhoto: true,
      hasAudio: true,
    },
    {
      id: 3,
      title: 'Pothole Issue',
      location: 'Highway 24, Sector 15',
      category: 'Road & Transportation',
      priority: 'Low',
      savedDate: '2025-09-18',
      description: 'Large pothole causing vehicle damage',
      hasPhoto: false,
      hasAudio: true,
    },
  ]);

  const getCategoryIcon = (category) => {
    const iconMap = {
      'Street Lighting': 'lightbulb-outline',
      'Water Supply': 'water-outline',
      'Road & Transportation': 'car-outline',
      'Electricity': 'flash-outline',
      'Waste Management': 'trash-outline',
      'Public Safety': 'shield-checkmark-outline',
    };
    return iconMap[category] || 'alert-circle-outline';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return '#EF4444';
      case 'Medium': return '#F97316';
      case 'Low': return '#10B981';
      default: return '#6B7280';
    }
  };

  const getCategoryColor = (category) => {
    const colorMap = {
      'Street Lighting': '#8B5CF6',
      'Water Supply': '#3B82F6', 
      'Road & Transportation': '#F59E0B',
      'Electricity': '#EF4444',
      'Waste Management': '#10B981',
      'Public Safety': '#EC4899',
    };
    return colorMap[category] || '#6B7280';
  };

  const submitDraft = (draft) => {
    alert(`"${draft.title}" submitted successfully!`);
    setDrafts(drafts.filter(d => d.id !== draft.id));
  };

  const deleteDraft = (draft) => {
    setDrafts(drafts.filter(d => d.id !== draft.id));
  };

  const editDraft = (draft) => {
    // Navigate to report screen with draft data
    navigation.navigate('Report', { draft });
  };

  const renderDraft = ({ item }) => (
    <View style={styles.draftCard}>
      {/* Header Section */}
      <View style={styles.cardHeader}>
        <View style={styles.leftSection}>
          <View style={[styles.categoryIcon, { backgroundColor: getCategoryColor(item.category) + '20' }]}>
            <Ionicons name={getCategoryIcon(item.category)} size={20} color={getCategoryColor(item.category)} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.draftTitle}>{item.title}</Text>
            <View style={styles.locationRow}>
              <Feather name="map-pin" size={12} color="#6B7280" />
              <Text style={styles.locationText}>{item.location}</Text>
            </View>
          </View>
        </View>
        <View style={styles.rightSection}>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(item.priority) }]}>
            <Text style={styles.priorityText}>{item.priority}</Text>
          </View>
          <View style={styles.offlineIndicator}>
            <View style={styles.offlineDot} />
            <Text style={styles.offlineText}>Offline</Text>
          </View>
        </View>
      </View>

      {/* Content Section */}
      <View style={styles.contentSection}>
        <Text style={styles.categoryTag}>{item.category}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        
        {/* Media Indicators */}
        <View style={styles.mediaSection}>
          {item.hasPhoto && (
            <View style={styles.mediaTag}>
              <MaterialIcons name="photo-camera" size={14} color="#059669" />
              <Text style={styles.mediaText}>Photo</Text>
            </View>
          )}
          {item.hasAudio && (
            <View style={styles.mediaTag}>
              <MaterialIcons name="mic" size={14} color="#DC2626" />
              <Text style={styles.mediaText}>Audio</Text>
            </View>
          )}
        </View>
      </View>

      {/* Footer Section */}
      <View style={styles.cardFooter}>
        <Text style={styles.savedDate}>Saved on {item.savedDate}</Text>
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.editButton} onPress={() => editDraft(item)}>
            <MaterialIcons name="edit" size={16} color="#6366F1" />
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.submitButton} onPress={() => submitDraft(item)}>
            <MaterialIcons name="cloud-upload" size={16} color="white" />
            <Text style={styles.submitButtonText}>Submit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={() => deleteDraft(item)}>
            <MaterialIcons name="delete-outline" size={16} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <FontAwesome5 name="cloud-download-alt" size={48} color="#9CA3AF" />
      </View>
      <Text style={styles.emptyTitle}>No Offline Drafts</Text>
      <Text style={styles.emptySubtitle}>
        Your saved reports will appear here when you're offline
      </Text>
      <TouchableOpacity style={styles.createButton} onPress={() => navigation.navigate('Report')}>
        <MaterialIcons name="add" size={20} color="white" />
        <Text style={styles.createButtonText}>Create New Report</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
      
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Offline Drafts</Text>
          <Text style={styles.headerSubtitle}>{drafts.length} saved reports</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.syncIndicator}>
            <MaterialIcons name="sync-disabled" size={20} color="#F97316" />
          </View>
        </View>
      </View>

      {drafts.length === 0 ? renderEmptyState() : (
        <FlatList
          data={drafts}
          renderItem={renderDraft}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  backButton: {
    padding: 8,
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  headerRight: {
    padding: 8,
  },
  syncIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 20,
  },
  draftCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    paddingBottom: 12,
  },
  leftSection: {
    flexDirection: 'row',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  draftTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
    color: 'white',
  },
  offlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  offlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#F97316',
    marginRight: 4,
  },
  offlineText: {
    fontSize: 10,
    color: '#F97316',
    fontWeight: '500',
  },
  contentSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  categoryTag: {
    fontSize: 12,
    color: '#6366F1',
    fontWeight: '500',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
    marginBottom: 12,
  },
  mediaSection: {
    flexDirection: 'row',
    gap: 8,
  },
  mediaTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  mediaText: {
    fontSize: 10,
    color: '#374151',
    marginLeft: 4,
    fontWeight: '500',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  savedDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  editButtonText: {
    fontSize: 12,
    color: '#6366F1',
    marginLeft: 4,
    fontWeight: '500',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#10B981',
  },
  submitButtonText: {
    fontSize: 12,
    color: 'white',
    marginLeft: 4,
    fontWeight: '500',
  },
  deleteButton: {
    padding: 6,
    borderRadius: 6,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 32,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366F1',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  createButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 8,
  },
});