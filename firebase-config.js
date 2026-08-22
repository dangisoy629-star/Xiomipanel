// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

cconst firebaseConfig = {
  apiKey: "AIzaSyB29MCkwy_fAEAzjhu87Qqjj7UWAdRB9mc",
  authDomain: "xiomi-311a2.firebaseapp.com",
  databaseURL: "https://xiomi-311a2-default-rtdb.firebaseio.com",
  projectId: "xiomi-311a2",
  storageBucket: "xiomi-311a2.firebasestorage.app",
  messagingSenderId: "1064325639922",
  appId: "1:1064325639922:web:fe92b49c7a4e7af3c6ea6b",
  measurementId: "G-52MFJL6X8S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };