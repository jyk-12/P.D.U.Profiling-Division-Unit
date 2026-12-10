/* ========================= */
/* FIREBASE */
/* ========================= */

const firebaseConfig = {
    apiKey: "AIzaSyAkr0G09K7mTDioPLDoAzNziYsitOmXB4A",
    authDomain: "profileanalysis-edf44.firebaseapp.com",
    projectId: "profileanalysis-edf44",
    storageBucket: "profileanalysis-edf44.firebasestorage.app",
    messagingSenderId: "491487527685",
    appId: "1:491487527685:web:5907700d9d4e0fdac56d6c",
    measurementId: "G-9MHZ5002ZK"
};

/* Firebase가 이미 초기화되어 있으면 다시 하지 않음 */
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const db = firebase.firestore();

console.log("Firebase 연결 완료");
console.log(db);