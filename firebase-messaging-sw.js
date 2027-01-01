importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyC4RY9gPt9gdln2QA5EJ-PwU4F99qG0zcM",
  authDomain: "jupeb-gate.firebaseapp.com",
  projectId: "jupeb-gate",
  storageBucket: "jupeb-gate.firebasestorage.app",
  messagingSenderId: "311025265639",
  appId: "1:311025265639:web:6923741f915876a8e7eb42",
  measurementId: "G-TPLFDJRNVK"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'JUPEB Gate Reminder';
  const options = {
    body: payload.notification?.body || 'Time for your daily JUPEB rotation!',
    tag: 'jupeb-gate-reminder'
  };
  self.registration.showNotification(title, options);
});
