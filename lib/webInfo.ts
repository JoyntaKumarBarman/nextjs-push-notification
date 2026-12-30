// export const webInfo = {
//     vapidKey: import.meta.env.FIREBASE_VAPID_KEY
// }
//
// export const firebaseConfig = {
//     apiKey: import.meta.env.FIREBASE_API_KEY,
//     authDomain: import.meta.env.FIREBASE_AUTH_DOMAIN,
//     projectId: import.meta.env.FIREBASE_PROJECT_ID,
//     storageBucket: import.meta.env.FIREBASE_STORAGE_BUCKET,
//     messagingSenderId: import.meta.env.FIREBASE_MESSAGING_SENDER_ID,
//     appId: import.meta.env.FIREBASE_APP_ID,
//     // measurementId: import.meta.env.FIREBASE_MEASUREMENT_ID,
// }





export const webInfo = {
    vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
};

export const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};