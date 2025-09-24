// config/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBbm3MSNqWkDO34LY9_4wPuNhRaHwcjF9M",
  authDomain: "meetease-403d7.firebaseapp.com",
  projectId: "meetease-403d7",
  storageBucket: "meetease-403d7.appspot.com",
  messagingSenderId: "326910622675",
  appId: "1:326910622675:web:17c8f90798580473104d26",
  measurementId: "G-51VDW20G2W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Initialize Firebase Cloud Messaging
let messaging;
try {
  messaging = getMessaging(app);
} catch (error) {
  console.log('FCM not available:', error);
}

// FCM token management
const requestUserPermission = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: 'BBIUW7lzme2fbPefKpyiJS1OnuYAeanbpbpNwlv33USYVXv2-Y-SKq5Y0e2C-CSTktSZV2vqNcX7h87tnRGG6jc' // Add your VAPID key here
      });
      return token;
    }
  } catch (error) {
    console.log('Permission request failed:', error);
  }
  return null;
};

// Listen for foreground messages
const onMessageListener = () => {
  return new Promise((resolve) => {
    if (messaging) {
      onMessage(messaging, (payload) => {
        resolve(payload);
      });
    }
  });
};

export { 
  auth, 
  db, 
  storage, 
  messaging, 
  requestUserPermission, 
  onMessageListener 
}; 