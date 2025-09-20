// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// import Header from '../components/Header';
// import { COLORS } from '../utils/theme';

// export default function LoginScreen({ navigation }) {
//   const [mobile, setMobile] = useState('');
//   const [otp, setOtp] = useState('');
//   const [showOtp, setShowOtp] = useState(false);
//   const [generatedOtp, setGeneratedOtp] = useState('');

//   const requestOtp = () => {
//     if(mobile.length !== 10) {
//       Alert.alert('Error', 'Enter a valid 10-digit mobile number.');
//       return;
//     }
//     const otpGen = Math.floor(1000 + Math.random()*9000).toString();
//     setGeneratedOtp(otpGen);
//     setShowOtp(true);
//     Alert.alert('OTP Sent', `Simulated OTP: ${otpGen}`);
//   };

//   const verifyOtp = () => {
//     if(otp === generatedOtp) {
//       Alert.alert('Success','Login Successful!');
//       navigation.replace('Home');
//     } else {
//       Alert.alert('Error','Incorrect OTP');
//     }
//   };

//   return (
//     <View style={{flex:1, backgroundColor:COLORS.white}}>
//       <Header title="Jan Seva Connect - Login" />
//       <View style={styles.container}>
//         {!showOtp ? (
//           <>
//             <TextInput 
//               style={styles.input} 
//               placeholder="Enter Mobile Number" 
//               keyboardType="number-pad" 
//               value={mobile} 
//               onChangeText={setMobile} 
//             />
//             <TouchableOpacity style={styles.btn} onPress={requestOtp}>
//               <Text style={styles.btnText}>Request OTP</Text>
//             </TouchableOpacity>
//           </>
//         ) : (
//           <>
//             <TextInput 
//               style={styles.input} 
//               placeholder="Enter OTP" 
//               keyboardType="number-pad" 
//               value={otp} 
//               onChangeText={setOtp} 
//             />
//             <TouchableOpacity style={styles.btn} onPress={verifyOtp}>
//               <Text style={styles.btnText}>Verify OTP</Text>
//             </TouchableOpacity>
//           </>
//         )}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container:{flex:1, justifyContent:'center', alignItems:'center', padding:16},
//   input:{borderWidth:1, borderColor:COLORS.gray, width:'100%', padding:12, borderRadius:8, marginBottom:12},
//   btn:{backgroundColor:COLORS.green, padding:12, width:'100%', borderRadius:8, alignItems:'center'},
//   btnText:{color:COLORS.white, fontWeight:'700'}
// });



// import React, { useState } from "react";
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from "react-native";
// import { MaterialIcons, FontAwesome } from '@expo/vector-icons'; // Icons for Phone, Aadhaar, Shield

// const LoginScreen = ({ navigation }) => {
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [aadhaarNumber, setAadhaarNumber] = useState("");
//   const [otp, setOtp] = useState("");
//   const [loginMethod, setLoginMethod] = useState('phone'); // 'phone' | 'aadhaar'
//   const [step, setStep] = useState('input'); // 'input' | 'otp'
//   const [isLoading, setIsLoading] = useState(false);
//   const [generatedOtp, setGeneratedOtp] = useState("");

//   const handleSendOTP = () => {
//     // Validate input
//     if (loginMethod === 'phone' && phoneNumber.length !== 10) {
//       Alert.alert("Error", "Please enter a valid 10-digit mobile number");
//       return;
//     }
//     if (loginMethod === 'aadhaar' && aadhaarNumber.length !== 12) {
//       Alert.alert("Error", "Please enter a valid 12-digit Aadhaar number");
//       return;
//     }

//     setIsLoading(true);
//     const otpGen = Math.floor(100000 + Math.random() * 900000).toString(); // Generate 6-digit OTP
//     setGeneratedOtp(otpGen);

//     setTimeout(() => {
//       setIsLoading(false);
//       setStep('otp');
//       Alert.alert("OTP Sent", `Simulated OTP: ${otpGen}`);
//     }, 1500);
//   };

//   const handleVerifyOTP = () => {
//     if (otp !== generatedOtp) {
//       Alert.alert("Error", "Incorrect OTP");
//       return;
//     }

//     setIsLoading(true);
//     setTimeout(() => {
//       setIsLoading(false);
//       Alert.alert("Success", "Login Successful!");
//       navigation.replace("Home"); // Navigate to Home screen
//     }, 1000);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Logo & Title */}
//       <View style={styles.header}>
//         <View style={styles.logo}>
//           <FontAwesome name="shield" size={32} color="#FF9933" />
//         </View>
//         <Text style={styles.title}>Jan Seva Connect</Text>
//         <Text style={styles.subtitle}>Empowering Citizens, Building India</Text>
//       </View>

//       {/* Login Card */}
//       <View style={styles.card}>
//         <Text style={styles.cardTitle}>Secure Login</Text>

//         {step === 'input' ? (
//           <>
//             {/* Login Method Toggle */}
//             <View style={styles.toggleContainer}>
//               <TouchableOpacity
//                 style={[styles.toggleButton, loginMethod === 'phone' && styles.toggleActive]}
//                 onPress={() => setLoginMethod('phone')}
//               >
//                 <MaterialIcons name="phone" size={20} color={loginMethod === 'phone' ? "#fff" : "#666"} />
//                 <Text style={[styles.toggleText, loginMethod === 'phone' && styles.toggleTextActive]}>Mobile</Text>
//               </TouchableOpacity>
//               <TouchableOpacity
//                 style={[styles.toggleButton, loginMethod === 'aadhaar' && styles.toggleActive]}
//                 onPress={() => setLoginMethod('aadhaar')}
//               >
//                 <MaterialIcons name="credit-card" size={20} color={loginMethod === 'aadhaar' ? "#fff" : "#666"} />
//                 <Text style={[styles.toggleText, loginMethod === 'aadhaar' && styles.toggleTextActive]}>Aadhaar</Text>
//               </TouchableOpacity>
//             </View>

//             {/* Input Field */}
//             <Text style={styles.inputLabel}>{loginMethod === 'phone' ? 'Mobile Number' : 'Aadhaar Number'}</Text>
//             <TextInput
//               style={styles.input}
//               keyboardType="number-pad"
//               value={loginMethod === 'phone' ? phoneNumber : aadhaarNumber}
//               onChangeText={(text) =>
//                 loginMethod === 'phone'
//                   ? setPhoneNumber(text.replace(/\D/g, '').slice(0, 10))
//                   : setAadhaarNumber(text.replace(/\D/g, '').slice(0, 12))
//               }
//               placeholder={loginMethod === 'phone' ? 'Enter 10-digit mobile number' : 'Enter 12-digit Aadhaar number'}
//               maxLength={loginMethod === 'phone' ? 10 : 12}
//             />

//             {/* Send OTP Button */}
//             <TouchableOpacity style={styles.primaryButton} onPress={handleSendOTP} disabled={isLoading}>
//               {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryButtonText}>Send OTP</Text>}
//             </TouchableOpacity>
//           </>
//         ) : (
//           <>
//             {/* OTP Input */}
//             <Text style={styles.otpInfo}>
//               OTP sent to {loginMethod === 'phone'
//                 ? `+91 ${phoneNumber.slice(0, 3)}***${phoneNumber.slice(-3)}`
//                 : `Aadhaar ending ${aadhaarNumber.slice(-4)}`}
//             </Text>
//             <TextInput
//               style={styles.otpInput}
//               keyboardType="number-pad"
//               value={otp}
//               onChangeText={(text) => setOtp(text.replace(/\D/g, '').slice(0, 6))}
//               placeholder="Enter 6-digit OTP"
//               maxLength={6}
//             />

//             <TouchableOpacity style={styles.successButton} onPress={handleVerifyOTP} disabled={isLoading}>
//               {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.successButtonText}>Verify & Login</Text>}
//             </TouchableOpacity>

//             <TouchableOpacity onPress={() => setStep('input')}>
//               <Text style={styles.backText}>← Back to {loginMethod === 'phone' ? 'Mobile' : 'Aadhaar'} Input</Text>
//             </TouchableOpacity>
//           </>
//         )}

//         <View style={styles.demoBox}>
//           <Text style={styles.demoText}>
//             Demo Mode: Use any valid number format. OTP will be shown in alert.
//           </Text>
//         </View>
//       </View>

//       {/* Footer */}
//       <Text style={styles.footer}>Secured by Government of India Digital Framework</Text>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#E0F7FA', padding: 16, justifyContent: 'center' },
//   header: { alignItems: 'center', marginBottom: 24 },
//   logo: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
//   title: { fontSize: 28, fontWeight: 'bold', color: '#333' },
//   subtitle: { fontSize: 14, color: '#666' },
//   card: { backgroundColor: '#fff', borderRadius: 12, padding: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 8, elevation: 4 },
//   cardTitle: { fontSize: 20, fontWeight: '600', textAlign: 'center', marginBottom: 16 },
//   toggleContainer: { flexDirection: 'row', marginBottom: 16, backgroundColor: '#f0f0f0', borderRadius: 8 },
//   toggleButton: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 10, borderRadius: 8 },
//   toggleActive: { backgroundColor: '#43BCCD' },
//   toggleText: { marginLeft: 8, fontSize: 14, color: '#666' },
//   toggleTextActive: { color: '#fff', fontWeight: '600' },
//   inputLabel: { marginBottom: 6, fontSize: 14, color: '#333' },
//   input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 },
//   primaryButton: { backgroundColor: '#43BCCD', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 16 },
//   primaryButtonText: { color: '#fff', fontWeight: '600' },
//   otpInfo: { textAlign: 'center', marginBottom: 12, color: '#666', fontSize: 14 },
//   otpInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, textAlign: 'center', fontSize: 24, letterSpacing: 8, marginBottom: 16 },
//   successButton: { backgroundColor: '#3F9C80', padding: 12, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
//   successButtonText: { color: '#fff', fontWeight: '600' },
//   backText: { textAlign: 'center', color: '#666', fontSize: 14 },
//   demoBox: { marginTop: 12, padding: 8, backgroundColor: '#f0f0f0', borderRadius: 8 },
//   demoText: { textAlign: 'center', color: '#666', fontSize: 12 },
//   footer: { textAlign: 'center', marginTop: 16, fontSize: 12, color: '#666' },
// });

// export default LoginScreen;




import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons, FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const LoginScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [loginMethod, setLoginMethod] = useState("phone"); // phone | aadhaar
  const [step, setStep] = useState("input"); // input | otp
  const [isLoading, setIsLoading] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleSendOTP = () => {
    if (loginMethod === "phone" && phoneNumber.length !== 10) {
      Alert.alert("Error", "Please enter a valid 10-digit mobile number");
      return;
    }
    if (loginMethod === "aadhaar" && aadhaarNumber.length !== 12) {
      Alert.alert("Error", "Please enter a valid 12-digit Aadhaar number");
      return;
    }

    setIsLoading(true);
    const otpGen = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(otpGen);

    setTimeout(() => {
      setIsLoading(false);
      setStep("otp");
      Alert.alert("OTP Sent", `Simulated OTP: ${otpGen}`);
    }, 1500);
  };

  const handleVerifyOTP = () => {
    if (otp !== generatedOtp) {
      Alert.alert("Error", "Incorrect OTP");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert("Success", "Login Successful!");
      navigation.replace("Home");
    }, 1000);
  };

  return (
    <LinearGradient
      colors={["#1d4ed8", "#2563eb", "#3b82f6"]}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <FontAwesome name="shield" size={38} color="#fff" />
        </View>
        <Text style={styles.title}>Jan Seva Connect</Text>
        <Text style={styles.subtitle}>
          Empowering Citizens, Building India 🇮🇳
        </Text>
      </View>

      {/* Login Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Secure Login</Text>

        {step === "input" ? (
          <>
            {/* Toggle */}
            <View style={styles.toggleContainer}>
              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  loginMethod === "phone" && styles.toggleActive,
                ]}
                onPress={() => setLoginMethod("phone")}
              >
                <MaterialIcons
                  name="phone"
                  size={20}
                  color={loginMethod === "phone" ? "#fff" : "#666"}
                />
                <Text
                  style={[
                    styles.toggleText,
                    loginMethod === "phone" && styles.toggleTextActive,
                  ]}
                >
                  Mobile
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleButton,
                  loginMethod === "aadhaar" && styles.toggleActive,
                ]}
                onPress={() => setLoginMethod("aadhaar")}
              >
                <MaterialIcons
                  name="credit-card"
                  size={20}
                  color={loginMethod === "aadhaar" ? "#fff" : "#666"}
                />
                <Text
                  style={[
                    styles.toggleText,
                    loginMethod === "aadhaar" && styles.toggleTextActive,
                  ]}
                >
                  Aadhaar
                </Text>
              </TouchableOpacity>
            </View>

            {/* Input */}
            <Text style={styles.inputLabel}>
              {loginMethod === "phone" ? "Mobile Number" : "Aadhaar Number"}
            </Text>
            <TextInput
              style={styles.input}
              keyboardType="number-pad"
              value={loginMethod === "phone" ? phoneNumber : aadhaarNumber}
              onChangeText={(text) =>
                loginMethod === "phone"
                  ? setPhoneNumber(text.replace(/\D/g, "").slice(0, 10))
                  : setAadhaarNumber(text.replace(/\D/g, "").slice(0, 12))
              }
              placeholder={
                loginMethod === "phone"
                  ? "Enter 10-digit mobile number"
                  : "Enter 12-digit Aadhaar number"
              }
              placeholderTextColor="#999"
              maxLength={loginMethod === "phone" ? 10 : 12}
            />

            {/* Send OTP */}
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleSendOTP}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.primaryButtonText}>Send OTP</Text>
              )}
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* OTP Section */}
            <Text style={styles.otpInfo}>
              OTP sent to{" "}
              {loginMethod === "phone"
                ? `+91 ${phoneNumber.slice(0, 3)}***${phoneNumber.slice(-3)}`
                : `Aadhaar ending ${aadhaarNumber.slice(-4)}`}
            </Text>
            <TextInput
              style={styles.otpInput}
              keyboardType="number-pad"
              value={otp}
              onChangeText={(text) => setOtp(text.replace(/\D/g, "").slice(0, 6))}
              placeholder="Enter 6-digit OTP"
              placeholderTextColor="#999"
              maxLength={6}
            />

            <TouchableOpacity
              style={styles.successButton}
              onPress={handleVerifyOTP}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.successButtonText}>Verify & Login</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setStep("input")}>
              <Text style={styles.backText}>
                ← Back to {loginMethod === "phone" ? "Mobile" : "Aadhaar"} Input
              </Text>
            </TouchableOpacity>
          </>
        )}

        <View style={styles.demoBox}>
          <Text style={styles.demoText}>
            Demo Mode: Use any valid number format. OTP will be shown in alert.
          </Text>
        </View>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>
        Secured by Government of India Digital Framework
      </Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center" },
  header: { alignItems: "center", marginBottom: 24 },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  subtitle: { fontSize: 14, color: "#e0f2fe", textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  cardTitle: { fontSize: 20, fontWeight: "600", textAlign: "center", marginBottom: 16, color: "#1d4ed8" },
  toggleContainer: { flexDirection: "row", marginBottom: 16, borderRadius: 8, overflow: "hidden" },
  toggleButton: { flex: 1, flexDirection: "row", justifyContent: "center", alignItems: "center", padding: 10, backgroundColor: "#f0f0f0" },
  toggleActive: { backgroundColor: "#2563eb" },
  toggleText: { marginLeft: 8, fontSize: 14, color: "#666" },
  toggleTextActive: { color: "#fff", fontWeight: "600" },
  inputLabel: { marginBottom: 6, fontSize: 14, color: "#333" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 16, fontSize: 16, color: "#000" },
  primaryButton: { backgroundColor: "#3b82f6", padding: 14, borderRadius: 10, alignItems: "center", marginBottom: 16 },
  primaryButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  otpInfo: { textAlign: "center", marginBottom: 12, color: "#555", fontSize: 14 },
  otpInput: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, textAlign: "center", fontSize: 22, letterSpacing: 8, marginBottom: 16, color: "#000" },
  successButton: { backgroundColor: "#18bbe0", padding: 14, borderRadius: 10, alignItems: "center", marginBottom: 12 },
  successButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  backText: { textAlign: "center", color: "#2563eb", fontSize: 14, marginTop: 8 },
  demoBox: { marginTop: 12, padding: 8, backgroundColor: "#f9fafb", borderRadius: 8 },
  demoText: { textAlign: "center", color: "#666", fontSize: 12 },
  footer: { textAlign: "center", marginTop: 16, fontSize: 12, color: "#e0f2fe" },
});

export default LoginScreen;
