'use client';

import {useEffect} from "react";
import {getFirebaseFCMToken} from "../firebase";

export default function Home({children}) {
    const handleSubscribe = async () => {
        const fcmToken = await getFirebaseFCMToken();
        console.log("FCM token", fcmToken);
    }
    useEffect(() => {
        handleSubscribe().then()
    }, []);

    return (
        <div>
            {children}

        </div>
    );
};
