/* eslint-disable no-undef */

importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.19.0/firebase-messaging-compat.js');

// 2. Initialize the app
firebase.initializeApp({
    apiKey: "AIzaSyBjYOIP_qswitUblyEC8eD_u_IETSpK33I",
    authDomain: "simple-firebase-77cbc.firebaseapp.com",
    projectId: "simple-firebase-77cbc",
    storageBucket: "simple-firebase-77cbc.firebasestorage.app",
    messagingSenderId: 700977985737,
    appId: "1:700977985737:web:799d3a8abac7a8fd197518",
});

// 3. Initialize messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
    console.log("Background message received: ", payload);

    const notificationTitle = payload.notification.title;
    const notificationOptions = {
        body: payload.notification.body,
        icon: '/favicon.ico' // Ensure this path matches an actual icon in your public folder
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
});


self.addEventListener('notificationclick', (event) => {
    const click_action = event?.notification?.data?.click_action;
    // event?.notification.close();
    event?.waitUntil(
        event?.currentTarget?.clients.openWindow(click_action)
    )
})

