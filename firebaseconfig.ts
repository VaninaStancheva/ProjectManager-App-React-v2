import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Values come from .env files (see .env.example). Vite replaces
// import.meta.env.VITE_* with the real strings at build time.
const env = import.meta.env;

const firebaseConfig = {
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: env.VITE_FIREBASE_APP_ID,
    measurementId: env.VITE_FIREBASE_MEASUREMENT_ID, // optional
};

// Fail fast with a clear message instead of a cryptic Firebase error.
const required = ["apiKey", "authDomain", "projectId", "appId"] as const;
const missing = required.filter((key) => !firebaseConfig[key]);
if (missing.length > 0) {
    throw new Error(
        `Missing Firebase env vars: ${missing.join(", ")}. ` +
        "Copy .env.example to .env.local and fill in the values."
    );
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Debug logs only while running `npm run dev`; stripped from production builds.
if (import.meta.env.DEV) {
    console.log(getApps().length > 0 ? "Firebase is connected!" : "Firebase is NOT connected.");
    console.log("Firebase project:", firebaseConfig.projectId);
}
