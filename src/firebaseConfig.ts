import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Shared Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCqAoxETs_gyv_HWVa6O1jx0nCFZfRBdQA",
  authDomain: "multi-tanent-projects.firebaseapp.com",
  projectId: "multi-tanent-projects",
  storageBucket: "multi-tanent-projects.firebasestorage.app",
  messagingSenderId: "994746165516",
  appId: "1:994746165516:web:7a2422e6ad6b0d3c41c129"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const functions = getFunctions(app, "us-central1");
export const auth = getAuth(app);
export const storage = getStorage(app);

/**
 * Wrapper for Cloud Functions to ensure storeId is always passed.
 */
export const callFunction = async <TResult = unknown>(functionName: string, storeId: string, data: Record<string, unknown> = {}) => {
  try {
    const fn = httpsCallable(functions, functionName);
    // data.productData is used for addProduct specifically
    const response = await fn({ ...data, storeId });
    return response.data as TResult;
  } catch (error) {
    console.error(`Error calling ${functionName}:`, error);
    throw error;
  }
};
