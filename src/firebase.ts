import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
const app = initializeApp({apiKey:"AIzaSyDCUzGht4LyEXegEBhKkiF45FEBdHXzC5U",authDomain:"bistro-popeye.firebaseapp.com",projectId:"bistro-popeye",storageBucket:"bistro-popeye.firebasestorage.app",messagingSenderId:"362222473675",appId:"1:362222473675:web:a60516e7e34c3998c7664e"})
export const auth=getAuth(app)
export const db=getFirestore(app)
export const adminUid="Rizy0H4E46MgE9EjuzL62m3Ryg52"
