import fs from 'node:fs';
import path from 'node:path';
import { cert, getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { env } from './env.js';

const serviceAccountPath = path.resolve(process.cwd(), env.firebase.serviceAccountPath);

if (!fs.existsSync(serviceAccountPath)) {
  throw new Error(`Firebase service account file not found: ${serviceAccountPath}`);
}

let serviceAccount;

try {
  serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
} catch {
  throw new Error('Firebase service account file contains invalid JSON');
}

if (!serviceAccount.project_id || !serviceAccount.client_email || !serviceAccount.private_key) {
  throw new Error('Firebase service account file is missing required credentials');
}

const firebaseApp = getApps().length > 0? getApp() : initializeApp({credential: cert(serviceAccount),projectId: serviceAccount.project_id,});

export const firebaseAuth = getAuth(firebaseApp);
export { firebaseApp };
