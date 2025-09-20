// // // import React, { useEffect } from 'react';
// // // import { View, Text, StyleSheet, Image } from 'react-native';
// // // import { COLORS } from '../utils/theme';

// // // export default function SplashScreen({ navigation }) {
// // //   useEffect(() => {
// // //     const timer = setTimeout(() => {
// // //       navigation.replace('Login'); // Navigate to Login after 3 seconds
// // //     }, 3000);

// // //     return () => clearTimeout(timer);
// // //   }, []);

// // //   return (
// // //     <View style={styles.container}>
// // //       {/* Optional: Add an app logo here */}
// // //       <Text style={styles.title}>Jan Seva Connect</Text>
// // //       <Text style={styles.subtitle}>Citizen Issue Reporting</Text>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container:{
// // //     flex:1,
// // //     justifyContent:'center',
// // //     alignItems:'center',
// // //     backgroundColor:COLORS.white
// // //   },
// // //   title:{
// // //     fontSize:28,
// // //     fontWeight:'700',
// // //     color:COLORS.saffron,
// // //     marginBottom:12
// // //   },
// // //   subtitle:{
// // //     fontSize:16,
// // //     color:COLORS.green,
// // //     fontWeight:'600'
// // //   }
// // // });


// // // import React, { useEffect } from 'react';
// // // import { View, Text, StyleSheet } from 'react-native';
// // // import { COLORS } from '../utils/theme';

// // // export default function SplashScreen({ navigation }) {
// // //   useEffect(() => {
// // //     // Only run if navigation exists (important for web preview)
// // //     if (navigation && navigation.replace) {
// // //       const timer = setTimeout(() => {
// // //         navigation.replace('Login'); // Navigate to Login after 3 seconds
// // //       }, 3000);

// // //       return () => clearTimeout(timer);
// // //     }
// // //   }, [navigation]);

// // //   return (
// // //     <View style={styles.container}>
// // //       {/* Optional: Add a logo */}
// // //       <Text style={styles.title}>Jan Seva Connect</Text>
// // //       <Text style={styles.subtitle}>Citizen Issue Reporting</Text>
// // //     </View>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   container:{
// // //     flex:1,
// // //     justifyContent:'center',
// // //     alignItems:'center',
// // //     backgroundColor: COLORS.white,
// // //   },
// // //   title:{
// // //     fontSize:28,
// // //     fontWeight:'700',
// // //     color: COLORS.saffron,
// // //     marginBottom:12,
// // //   },
// // //   subtitle:{
// // //     fontSize:16,
// // //     color: COLORS.green,
// // //     fontWeight:'600',
// // //   },
// // // });




// // import React, { useEffect, useRef } from 'react';
// // import { View, Text, StyleSheet, Animated } from 'react-native';
// // import { LinearGradient } from 'expo-linear-gradient';
// // import { COLORS } from '..utils/theme.JS';
// //  // Make sure COLORS has primary, secondary, accent

// // export default function SplashScreen({ navigation }) {
// //   const dot1 = useRef(new Animated.Value(0)).current;
// //   const dot2 = useRef(new Animated.Value(0)).current;
// //   const dot3 = useRef(new Animated.Value(0)).current;
// //   const fadeAnim = useRef(new Animated.Value(0)).current;

// //   useEffect(() => {
// //     Animated.timing(fadeAnim, {
// //       toValue: 1,
// //       duration: 1200,
// //       useNativeDriver: true,
// //     }).start();

// //     const animateDot = (dot, delay) => {
// //       Animated.loop(
// //         Animated.sequence([
// //           Animated.timing(dot, { toValue: -10, duration: 300, useNativeDriver: true, delay }),
// //           Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
// //         ])
// //       ).start();
// //     };

// //     animateDot(dot1, 0);
// //     animateDot(dot2, 150);
// //     animateDot(dot3, 300);

// //     const timer = setTimeout(() => {
// //       navigation.replace('Login');
// //     }, 3000);

// //     return () => clearTimeout(timer);
// //   }, []);

// //   return (
// //     <LinearGradient
// //       colors={['#43BCCD', '#3F9C80']} // Blue gradient
// //       style={styles.container}
// //     >
// //       {/* Logo with initials */}
// //       <View style={styles.logoContainer}>
// //         <Text style={styles.logoText}>JSC</Text>
// //       </View>

// //       {/* App Title */}
// //       <Animated.Text style={[styles.title, { opacity: fadeAnim }]}>
// //         Jan Seva Connect
// //       </Animated.Text>
// //       <Animated.Text style={[styles.subtitle, { opacity: fadeAnim }]}>
// //         Citizen Issue Reporting
// //       </Animated.Text>

// //       {/* Loader Dots */}
// //       <View style={styles.loader}>
// //         <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
// //         <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
// //         <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
// //       </View>
// //     </LinearGradient>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex:1,
// //     justifyContent:'center',
// //     alignItems:'center',
// //   },
// //   logoContainer: {
// //     width:100,
// //     height:100,
// //     borderRadius:50,
// //     backgroundColor:'#fff',
// //     justifyContent:'center',
// //     alignItems:'center',
// //     marginBottom:20,
// //     shadowColor:'#000',
// //     shadowOpacity:0.1,
// //     shadowRadius:10,
// //     elevation:5,
// //   },
// //   logoText: {
// //     fontSize:36,
// //     fontWeight:'700',
// //     color:'#43BCCD',
// //   },
// //   title: {
// //     fontSize:28,
// //     fontWeight:'700',
// //     color:'#fff',
// //   },
// //   subtitle: {
// //     fontSize:16,
// //     fontWeight:'600',
// //     color:'#fff',
// //     marginBottom:40,
// //   },
// //   loader: {
// //     flexDirection:'row',
// //     justifyContent:'center',
// //     alignItems:'flex-end',
// //     height:20,
// //   },
// //   dot: {
// //     width:12,
// //     height:12,
// //     borderRadius:6,
// //     marginHorizontal:6,
// //     backgroundColor:'#fff', // Loader dots white for contrast
// //   },

// // });





// import React, { useEffect, useRef } from 'react';
// import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
// import { LinearGradient } from 'expo-linear-gradient';
// import { COLORS } from '../utils/theme'; // corrected import

// export default function SplashScreen({ navigation }) {
//   // Animated values for loader dots
//   const dot1 = useRef(new Animated.Value(0)).current;
//   const dot2 = useRef(new Animated.Value(0)).current;
//   const dot3 = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     const animateDot = (dot, delay) => {
//       Animated.loop(
//         Animated.sequence([
//           Animated.timing(dot, {
//             toValue: -10,
//             duration: 300,
//             easing: Easing.inOut(Easing.ease),
//             useNativeDriver: true,
//             delay,
//           }),
//           Animated.timing(dot, {
//             toValue: 0,
//             duration: 300,
//             easing: Easing.inOut(Easing.ease),
//             useNativeDriver: true,
//           }),
//         ])
//       ).start();
//     };

//     animateDot(dot1, 0);
//     animateDot(dot2, 150);
//     animateDot(dot3, 300);

//     const timer = setTimeout(() => {
//       navigation.replace('Login'); // Navigate to Login after 3 seconds
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <LinearGradient
//       colors={[COLORS.bluePrimary, COLORS.blueAccent]}
//       style={styles.container}
//     >
//       <Text style={styles.title}>Jan Seva Connect</Text>
//       <Text style={styles.subtitle}>Citizen Issue Reporting</Text>

//       {/* Loader */}
//       <View style={styles.loaderContainer}>
//         <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
//         <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
//         <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
//       </View>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 30,
//     fontWeight: '700',
//     color: COLORS.white,
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: COLORS.white,
//     marginBottom: 40,
//   },
//   loaderContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: 60,
//   },
//   dot: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     backgroundColor: COLORS.white,
//   },
// });



import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../utils/theme';

export default function SplashScreen({ navigation }) {
  // Animated values for text fade-in
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Animate text appearance
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.back(1.2)),
        useNativeDriver: true,
      }),
    ]).start();

    // Navigate to Login after 3 seconds
    const timer = setTimeout(() => {
      if (navigation && navigation.replace) {
        navigation.replace('Login');
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#2E3B82', '#1E40AF', '#3730A3']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.textContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Text style={styles.title}>JAN SEVA CONNECT</Text>
        <Text style={styles.subtitle}>Citizen Issue Reporting</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 1,
    textAlign: 'center',
  },
});