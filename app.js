// ===== Firebase Configuration =====
const firebaseConfig = {
    apiKey: "AIzaSyC07fg1eWmIlWhq-aVKwIE3YJEsDl8oH_M",
    authDomain: "divid-mores.firebaseapp.com",
    databaseURL: "https://divid-mores-default-rtdb.firebaseio.com",
    projectId: "divid-mores",
    storageBucket: "divid-mores.firebasestorage.app",
    messagingSenderId: "96902794085",
    appId: "1:96902794085:web:38711681e4f7251cbf2f8c"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ===== توليد اسم مستخدم تلقائي لكل زائر =====
const user = "User_" + Math.floor(Math.random() * 10000);

// ===== بيانات المستخدم (تقدر تغيرها حسب الحاجة) =====
let userData = 0;

// ===== حفظ البيانات تلقائي على Firebase كل ثانيتين =====
setInterval(() => {
    userData += Math.floor(Math.random() * 5); // تحديث تلقائي للبيانات
    db.ref('users/' + user).set({
        data: userData,
        timestamp: Date.now()
    });
}, 2000);

// ===== المزامنة التلقائية مع Firebase =====
db.ref('users').on('value', (snapshot) => {
    const allData = snapshot.val();
    renderData(allData);
});

// ===== تحديث واجهة المستخدم =====
function renderData(allData) {
    const container = document.getElementById('data-container');
    if (!container) return;
    container.innerHTML = ''; // مسح القديم

    for (let u in allData) {
        const div = document.createElement('div');
        div.textContent = `${u}: ${allData[u].data}`;
        container.appendChild(div);
    }
}
