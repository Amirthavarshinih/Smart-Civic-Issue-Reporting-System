// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import LoginScreen from '../screens/LoginScreen';
// import HomeScreen from '../screens/HomeScreen';
// import ReportScreen from '../screens/ReportScreen';
// import IssuesFeed from '../screens/IssuesFeed';
// import TrackProgress from '../screens/TrackProgress';
// import FeedbackScreen from '../screens/FeedbackScreen';
// import OfflineDrafts from '../screens/OfflineDrafts';
// import VoicebotPanel from '../screens/VoicebotPanel';
// import SplashScreen from '../screens/splashscreen';



// const Stack = createNativeStackNavigator();

// export default function RootNavigator() {
//   return (
//     <Stack.Navigator initialRouteName="Splash" screenOptions={{headerShown:false}}>
//     {/* <Stack.Navigator initialRouteName="Splash" screenOptions={{headerShown:false}}> */}

//         <Stack.Screen name="Splash" component={SplashScreen} />
//       <Stack.Screen name="Login" component={LoginScreen} />
//       <Stack.Screen name="Home" component={HomeScreen} />
//       <Stack.Screen name="Report" component={ReportScreen} />
//       <Stack.Screen name="Feed" component={IssuesFeed} />
//       <Stack.Screen name="Track" component={TrackProgress} />
//       <Stack.Screen name="Feedback" component={FeedbackScreen} />
//       <Stack.Screen name="Drafts" component={OfflineDrafts} />
//       <Stack.Screen name="Voicebot" component={VoicebotPanel} />
//     </Stack.Navigator>
//   );
// }


import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ReportScreen from '../screens/ReportScreen';
import IssuesFeed from '../screens/IssuesFeed';
import TrackProgress from '../screens/TrackProgress';
import FeedbackScreen from '../screens/FeedbackScreen';
import OfflineDrafts from '../screens/OfflineDrafts';
import VoicebotPanel from '../screens/VoicebotPanel';
import SplashScreen from '../screens/splashscreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Report" component={ReportScreen} />
      <Stack.Screen name="Feed" component={IssuesFeed} />
      <Stack.Screen name="Track" component={TrackProgress} />
      <Stack.Screen name="Feedback" component={FeedbackScreen} />
      <Stack.Screen name="Drafts" component={OfflineDrafts} />
      <Stack.Screen name="Voicebot" component={VoicebotPanel} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
