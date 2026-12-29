import { initializeApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAqEVi5nPuqrda_sFWobRK7123iADUNKLU",
  authDomain: "chat2026-efddf.firebaseapp.com",
  projectId: "chat2026-efddf",
  storageBucket: "chat2026-efddf.firebasestorage.app",
  messagingSenderId: "386354317824",
  appId: "1:386354317824:web:ec7b52745c0f76517b66e5"
}

const app = initializeApp(firebaseConfig)
const firestore: Firestore = getFirestore(app)

export { firestore }