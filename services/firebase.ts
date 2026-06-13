// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCoD14W7y7R0JUialnmOkDkNO8um0G_3L0",
  authDomain: "yau-smartgov-ai.firebaseapp.com",
  projectId: "yau-smartgov-ai",
  storageBucket: "yau-smartgov-ai.firebasestorage.app",
  messagingSenderId: "944377875729",
  appId: "1:944377875729:web:14bbd31c0712b5fcd510b0",
  measurementId: "G-0JVRBVJLJ2",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
