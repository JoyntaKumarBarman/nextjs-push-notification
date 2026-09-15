import {firebaseConfig, webInfo} from "./lib/webInfo";
import {getApp, getApps, initializeApp} from "firebase/app";
import {getMessaging, getToken, isSupported} from "firebase/messaging";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// const app = initializeApp(firebaseConfig);


let messaging: any = null;

const initializeMessaging = async () => {
    const supported = await isSupported();
    if (supported) {
        messaging = getMessaging(app);
    }
    return supported;
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();


export const getFirebaseFCMToken = async (): Promise<string | null> => {
    console.log("firebaseConfig ", firebaseConfig);
    try {
        // 1. Check browser compatibility
        const supported = await isSupported();
        if (!supported) {
            console.warn("Browser does not support Firebase Messaging.");
            return null;
        }

        // 2. Pre-check and request notification permission
        if (Notification.permission === "denied") {
            console.warn("Notification permission was previously denied.");
            return null;
        }

        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
            console.warn("Notification permission denied by user.");
            return null;
        }

        // 3. Register service worker and capture the registration object
        const swRegistration = await navigator.serviceWorker.register(
            "/firebase/firebase-messaging-sw.js"
        );

        // 4. Initialize Messaging and fetch FCM Token
        const messaging = getMessaging(app);
        const currentToken = await getToken(messaging, {
            vapidKey: webInfo?.vapidKey,
            serviceWorkerRegistration: swRegistration, // Explicitly pass the registration
        });

        if (currentToken) {
            return currentToken;
        } else {
            console.warn("No registration token available. Request permission to generate one.");
            return null;
        }
    } catch (error) {
        console.error("Error retrieving FCM token:", error);
        return null;
    }
};
export {messaging};









