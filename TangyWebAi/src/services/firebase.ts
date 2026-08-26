import { getApps, initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const requiredEnv = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export function getFirebaseDb() {
  const missing = Object.entries(requiredEnv)
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missing.length > 0) {
    throw new Error(`Firebase is not configured. Missing environment values: ${missing.join(', ')}`)
  }

  const app = getApps()[0] ?? initializeApp(requiredEnv)
  return getFirestore(app)
}

export function getSafeErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message.startsWith('Firebase is not configured')) {
    return 'Firebase is not configured. Add the required values to your environment file and restart the dev server.'
  }

  const code = typeof error === 'object' && error !== null && 'code' in error ? String(error.code) : ''
  if (code.includes('permission-denied')) {
    return 'Firebase denied this request. Publish the Firestore rules from this project, then refresh the page.'
  }
  if (code.includes('failed-precondition')) {
    return 'Firestore needs an index for this query. Open the index link in the browser console error to create it.'
  }

  return fallback
}
