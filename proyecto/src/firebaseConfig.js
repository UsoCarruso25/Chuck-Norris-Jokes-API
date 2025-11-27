import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyDaxYfTukwB-k4_QYwicHCGkbO4acqvdTM",
  authDomain: "chuck-norris-jokes-api-83f5a.firebaseapp.com",
  projectId: "chuck-norris-jokes-api-83f5a",
  storageBucket: "chuck-norris-jokes-api-83f5a.firebasestorage.app",
  messagingSenderId: "262796277236",
  appId: "1:262796277236:web:cdf74bd4e00607acff75a1"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };