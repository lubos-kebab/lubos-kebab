const firebaseConfig = {
  apiKey: "AIzaSyAzCbsML2VPlee-6fQ85HoIEH1OCo78edY",
  authDomain: "lubos-kebab.firebaseapp.com",
  databaseURL: "https://lubos-kebab-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "lubos-kebab",
  storageBucket: "lubos-kebab.firebasestorage.app",
  messagingSenderId: "871924497797",
  appId: "1:871924497797:web:26d827c7c318071490d8ec",
  measurementId: "G-PC9E9CC50Q"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

window.lubosAuth = typeof firebase.auth === "function" ? firebase.auth() : null;
window.lubosDb = typeof firebase.database === "function" ? firebase.database() : null;