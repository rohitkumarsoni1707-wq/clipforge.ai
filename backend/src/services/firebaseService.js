import admin from 'firebase-admin';
import config from '../config/index.js';

// Initialize Firebase Admin
try {
  if (config.firebaseServiceAccountKeyPath) {
    admin.initializeApp({
      credential: admin.credential.cert(config.firebaseServiceAccountKeyPath),
      storageBucket: config.firebaseStorageBucket,
    });
  } else if (config.firebaseProjectId) {
    admin.initializeApp({
      projectId: config.firebaseProjectId,
      storageBucket: config.firebaseStorageBucket,
    });
  }
} catch (error) {
  console.warn('Firebase Admin initialization failed. If running locally, please configure FIREBASE_SERVICE_ACCOUNT_KEY_PATH:', error.message);
}

export const bucket = admin.apps.length ? admin.storage().bucket() : null;

/**
 * Uploads a local file to Firebase Storage
 * @param {string} localFilePath Path to local file
 * @param {string} destinationPath Path in storage bucket
 * @returns {Promise<string>} Public or signed URL (placeholder for public path logic)
 */
export async function uploadToFirebase(localFilePath, destinationPath) {
  if (!bucket) throw new Error('Firebase bucket not initialized');

  await bucket.upload(localFilePath, {
    destination: destinationPath,
    public: true, // Make public for easy access by frontend, or we could use signed URLs
  });

  // Get public URL
  const file = bucket.file(destinationPath);
  
  // Google Cloud Storage public URL format
  return `https://storage.googleapis.com/${bucket.name}/${destinationPath}`;
}
