import { getApps, initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, initializeAuth } from 'firebase/auth';
import { connectDatabaseEmulator, getDatabase } from 'firebase/database';
import { persistence } from './authPersistence';

const emulatorHost = __DEV__ ? process.env.EXPO_PUBLIC_FIREBASE_EMULATOR_HOST : undefined;

const firebaseConfig = {
  apiKey: emulatorHost
    ? 'demo-iwamad-chat'
    : process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'AIzaSyBNZLphY6okB3iU64UWDylgHwWY5sGGBo4',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'iwamad-chat-3655d.firebaseapp.com',
  databaseURL: emulatorHost
    ? 'https://demo-iwamad-chat-default-rtdb.firebaseio.com'
    : process.env.EXPO_PUBLIC_FIREBASE_DATABASE_URL || 'https://iwamad-chat-3655d-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: emulatorHost
    ? 'demo-iwamad-chat'
    : process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'iwamad-chat-3655d',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const existingApp = getApps().find((app) => app.name === 'iwamad-chat');

export const app = existingApp ?? initializeApp(firebaseConfig, 'iwamad-chat');
export const auth = existingApp ? getAuth(app) : initializeAuth(app, { persistence });

if (emulatorHost && !existingApp) {
  connectAuthEmulator(auth, `http://${emulatorHost}:9099`, { disableWarnings: true });
}

export const db = getDatabase(app);

if (emulatorHost && !existingApp) {
  connectDatabaseEmulator(db, emulatorHost, 9000);
}
