import { createHmac } from 'node:crypto'
import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

let db
let hmacSecret

export function getFirebaseServices() {
  if (db) return { db, hmacSecret }

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON
  hmacSecret = process.env.FIREBASE_HMAC_SECRET
  if (!serviceAccountJson || !hmacSecret || hmacSecret.length < 32) {
    throw new Error('Firebase server credentials are not configured.')
  }

  const serviceAccount = JSON.parse(serviceAccountJson)
  const app = getApps().find((firebaseApp) => firebaseApp.name === 'portfolio-server') ||
    initializeApp({
      credential: cert(serviceAccount),
      projectId: serviceAccount.project_id,
    }, 'portfolio-server')

  db = getFirestore(app)
  return { db, hmacSecret }
}

export function makeHmac(secret, purpose, value) {
  return createHmac('sha256', secret).update(`${purpose}\0${value}`).digest('hex')
}
