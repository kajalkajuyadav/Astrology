// import React, { useEffect, useState } from 'react';
// import { Alert, Platform, StyleSheet, View, Text } from 'react-native'; 
// import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';

// // Nayi Library Import
// import BackgroundGeolocation from 'react-native-background-geolocation';

// const MyMap = () => {
//   const [location, setLocation] = useState(null);
//   const [isReady, setIsReady] = useState(false); // Check karega ki library ready hai

//   useEffect(() => {
    
//     // --- NAYI LIBRARY KA CONFIGURATION ---
//     const initBackgroundGeolocation = async () => {
//       try {
//         // Step 1: Library ko ready karo
//         const state = await BackgroundGeolocation.ready({
//           // --- Configuration (Zaroori) ---
//           desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
//           distanceFilter: 10, // 10 meter
//           stopOnTerminate: false, // App band hone par bhi chalti rahe
//           startOnBoot: false, // Phone start hone par auto-start nahi
//           logLevel: BackgroundGeolocation.LOG_LEVEL_VERBOSE,
          
//           // --- Notification (CRASH FIX) ---
//           notification: {
//             title: "HRMS Tracking",
//             text: "Aapki location track ho rahi hai.",
//             channelId: "hrms_location_channel",
//             channelName: "HRMS Tracking"
//           }
//         });

//         console.log("✅ BackgroundGeolocation ready state:", state);
//         setIsReady(true);
        
//         // Agar library ready hai, toh permission maango aur location lo
//         if (state.enabled) {
//           getLoc();
//         } else {
//           // Permissions maango (Library yeh khud karegi)
//           const status = await BackgroundGeolocation.requestPermission();
//           if (status === BackgroundGeolocation.AUTHORIZATION_STATUS_ALWAYS || status === BackgroundGeolocation.AUTHORIZATION_STATUS_WHEN_IN_USE) {
//             console.log("✅ Permissions mil gayi. Location le rahe hain...");
//             getLoc();
//           } else {
//             Alert.alert("Permission Error", "Sabhi permissions zaroori hain.");
//           }
//         }
//       } catch (e) {
//         console.error("❌ BackgroundGeolocation.ready() error:", e);
//       }
//     };

//     // --- NAYI LIBRARY SE LOCATION LENA ---
//     const getLoc = () => {
//       BackgroundGeolocation.getCurrentPosition({
//         timeout: 30,          // 30 second timeout
//         samples: 3,           // 3 sample lega
//         desiredAccuracy: 40   // 40 meter tak theek hai
//       })
//       .then(pos => {
//         console.log('📍 Location Found (Nayi Library):', pos.coords);
//         setLocation({
//           latitude: pos.coords.latitude,
//           longitude: pos.coords.longitude,
//         });
//       })
//       .catch(error => {
//         console.log('❌ Location Error (Nayi Library):', error);
//       });
//     };

//     initBackgroundGeolocation();

//   }, []); // Yeh useEffect app khulte hi ek baar chalta hai

//   // --- JSX (Jo screen par dikhega) ---

//   // Jab tak library ready nahi hoti, loading dikhao
//   if (!isReady) {
//     return (
//       <View style={styles.centerContainer}>
//         <Text style={styles.loadingText}>Initializing Location Service...</Text>
//       </View>
//     );
//   }

//   // Sab Sahi Hai (Map Dikhao)
//   return (
//     <MapView
//       style={styles.map} 
//       provider={PROVIDER_GOOGLE}
//       showsUserLocation={true}
//       region={
//         location
//           ? { // User ki location
//               latitude: location.latitude,
//               longitude: location.longitude,
//               latitudeDelta: 0.01,
//               longitudeDelta: 0.01,
//             }
//           : { // Default Region (India Gate)
//               latitude: 28.6139,
//               longitude: 77.209,
//               latitudeDelta: 0.5,
//               longitudeDelta: 0.5,
//             }
//       }
//     >
//     {/* User ki location par pin dikhao */}
//     {location && (
//         <Marker
//             coordinate={location}
//             title="Aapki Location"
//         />
//     )}
//     </MapView>
//   );
// };

// const styles = StyleSheet.create({
//   map: {
//     ...StyleSheet.absoluteFillObject,
//   },
//   centerContainer: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: 20,
//     backgroundColor: '#fff',
//   },
//   loadingText: {
//     fontSize: 18,
//     color: '#333',
//   },
// });

// export default MyMap;

/**
 * ============================================
 * ASLI REACT NATIVE CHECK-IN APP
 * ============================================
 * YEH CODE SIRF REACT NATIVE PROJECT MEIN CHALEGA.
 * YEH WEB PREVIEW MEIN ERROR DIKHAAYEGA.
 *
 * Ise chalaane se pehle, project folder mein yeh commands chalaayein:
 * 1. yarn add react-native-geolocation-service
 * 2. yarn add react-native-background-timer
 * 3. npx pod-install (agar iOS par hain)
 * 4. AndroidManifest.xml aur Info.plist mein permissions add karein.
 * ============================================
 */
import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  Button,
  PermissionsAndroid, // Android ke liye zaroori
  Platform, // OS check karne ke liye
  Alert, // User ko message dikhaane ke liye
} from 'react-native';

// Asli libraries ko import karein
import Geolocation from 'react-native-geolocation-service';
import BackgroundTimer from 'react-native-background-timer';

const Home = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [statusMessage, setStatusMessage] = useState('Aap abhi checked-out hain.');
  const [hasLocationPermission, setHasLocationPermission] = useState(false);

  // Yeh effect app khulte hi location permission maangega
  useEffect(() => {
    requestLocationPermission();
  }, []);

  // --- Step 2: Asli Location Permission Maangna ---
  const requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      // iOS ke liye
      const auth = await Geolocation.requestAuthorization('always'); // 'always' zaroori hai background ke liye
      if (auth === 'granted') {
        setHasLocationPermission(true);
      } else {
        setStatusMessage('iOS permission nahi mili.');
      }
    }

    if (Platform.OS === 'android') {
      // Android ke liye
      try {
        // Pehle Fine Location
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission Zaroori Hai',
            message: 'Yeh app check-in ke liye location chahta hai.',
            buttonPositive: 'OK',
          },
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          // Phir Background Location (Agar Android 10+)
          const backgroundGranted = await PermissionsAndroid.request(
             PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
             {
               title: 'Background Location Permission',
               message: 'Yeh app background mein bhi location track karega, check-in rehne tak.',
               buttonPositive: 'OK',
             }
          );
          
          if (backgroundGranted === PermissionsAndroid.RESULTS.GRANTED) {
            setHasLocationPermission(true);
          } else {
            setStatusMessage('Background permission nahi mili.');
          }
        } else {
          setStatusMessage('Location permission nahi mili.');
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  // --- Step 3: Location Fetch Karne ka Function ---
  const fetchLocation = () => {
    if (!hasLocationPermission) {
      setStatusMessage('Pehle location ki permission dein.');
      return;
    }

    Geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const newLocation = { latitude, longitude };
        setCurrentLocation(newLocation);
        console.log('Location updated:', newLocation);
        // !! Yahaan par aap `fetch` ka istemaal karke location server par bhej sakte hain !!
        // fetch('https://aapka-server.com/api/update-location', {
        //   method: 'POST',
        //   body: JSON.stringify(newLocation)
        // });
      },
      (error) => {
        console.log(error.code, error.message);
        setStatusMessage('Location nahi mil pa rahi.');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000, distanceFilter: 50 } // Har 50 meter par bhi update
    );
  };

  // --- Step 4: Check-in Logic ---
  const handleCheckIn = () => {
    if (!hasLocationPermission) {
      Alert.alert('Permission Error', 'Aapne location ki permission nahi di hai. Please app settings se allow karein.');
      return;
    }

    // Pehli baar location turant fetch karein
    fetchLocation();

    // Background timer shuru karein (har 5 minute = 300000 ms)
    BackgroundTimer.runBackgroundTimer(() => {
      // Yeh code har 5 minute mein chalta rahega, app band hone par bhi
      fetchLocation();
    }, 300000); // 300000ms = 5 minutes

    setIsCheckedIn(true);
    setStatusMessage('Aap successfully checked-in hain. Background tracking shuru.');
  };

  // --- Step 5: Check-out Logic ---
  const handleCheckOut = () => {
    // Background timer ko turant band karein
    BackgroundTimer.stopBackgroundTimer();

    setIsCheckedIn(false);
    setStatusMessage('Aap successfully checked-out hain. Tracking band.');
    setCurrentLocation(null); // Location ko clear karein
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle={'dark-content'} />
      <View style={styles.mainView}>
        <Text style={styles.title}>Check-in/Check-out App</Text>
        <Text style={styles.status(isCheckedIn)}>
          {statusMessage}
        </Text>

        <View style={styles.buttonContainer}>
          <Button
            title="Check-in Karein"
            onPress={handleCheckIn}
            disabled={isCheckedIn || !hasLocationPermission}
            color="#4CAF50" // Green
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Check-out Karein"
            onPress={handleCheckOut}
            disabled={!isCheckedIn}
            color="#f44336" // Red
          />
        </View>

        {currentLocation && (
          <View style={styles.locationBox}>
            <Text style={styles.locationTitle}>Aakhri Location:</Text>
            <Text>Latitude: {currentLocation.latitude.toFixed(4)}</Text>
            <Text>Longitude: {currentLocation.longitude.toFixed(4)}</Text>
          </View>
        )}

        <Text style={styles.permissionStatus}>
          Location Permission: {hasLocationPermission ? 'Haan' : 'Nahi'}
        </Text>
      </View>
    </SafeAreaView>
  );
};

// --- Styles (Yeh React Native ke styles hain) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  status: (isCheckedIn) => ({
    fontSize: 18,
    fontStyle: 'italic',
    marginBottom: 30,
    color: isCheckedIn ? 'green' : 'red',
    textAlign: 'center',
  }),
  buttonContainer: {
    width: '80%',
    marginVertical: 10,
  },
  locationBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 8,
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  locationTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  permissionStatus: {
    position: 'absolute',
    bottom: 10,
    fontSize: 12,
    color: 'gray',
  },
});

export default Home;