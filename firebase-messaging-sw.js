importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyA0lf7eH6azSsb1P8-glZzgGzpn8ft7RM0",
  authDomain: "sos-connect-2026-bb4f5.firebaseapp.com",
  databaseURL: "https://sos-connect-2026-bb4f5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "sos-connect-2026-bb4f5",
  storageBucket: "sos-connect-2026-bb4f5.firebasestorage.app",
  messagingSenderId: "125748463508",
  appId: "1:125748463508:web:4e1f9e98e8b73d7fb77181",
  measurementId: "G-E4YK7B0LDM"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const notificationTitle = "🚨 SOS CONNECT ALERT";
  const notificationOptions = {
    body: "Emergency alert received!",
    icon: "/SOS-Connect/assets/icon.png",
    tag: "sos-alert",
    requireInteraction: true
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
