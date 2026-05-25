import emailjs from 'https://cdn.jsdelivr.net/npm/emailjs-com@3.2.0/dist/email.min.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";
import { get, child } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-database.js";
form.addEventListener("submit", function(e) {
e.preventDefault();

const templateParams = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    subject: document.getElementById("subject").value,
    message: document.getElementById("message").value
};

emailjs.send('YOUR_SERVICE_ID','YOUR_TEMPLATE_ID', templateParams,'YOUR_PUBLIC_KEY')
    .then(function(response) {
    console.log('SUCCESS!', response.status, response.text);
    document.getElementById("popup").style.display = "flex";
    form.reset();
    }, function(error) {
    console.log('FAILED...', error);
    });
});




  // Form submit handler
const form = document.getElementById("contactForm");
form.addEventListener("submit", function(e) {
    e.preventDefault(); // يمنع الريفرش

    // جمع القيم
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // حفظ الرسالة في Firebase
    push(ref(db, "messages"), { name, email, phone, subject, message });

    // عرض Popup
    document.getElementById("popup").style.display = "flex";

    // إعادة ضبط الفورم
    form.reset();
});

  // إغلاق Popup
window.closePopup = function() {
    document.getElementById("popup").style.display = "none";
}


const messagesList = document.getElementById("messagesList");

function fetchMessages() {
    const dbRef = ref(db);
    get(child(dbRef, "messages")).then((snapshot) => {
        messagesList.innerHTML = ""; // نفضي القائمة قبل الإضافة
        if (snapshot.exists()) {
            const data = snapshot.val();
            Object.keys(data).forEach((key) => {
                const msg = data[key];
                const li = document.createElement("li");
                li.innerHTML = `<strong>${msg.name}</strong> (${msg.email}, ${msg.phone}): ${msg.subject} - ${msg.message}`;
                messagesList.appendChild(li);
            });
        } else {
            messagesList.innerHTML = "<li>No messages yet.</li>";
        }
    }).catch((error) => {
        console.error(error);
    });
}

// استدعي الدالة مرة عند تحميل الصفحة
fetchMessages();

// لو عايز، ممكن تعمل Refresh تلقائي كل 10 ثواني:
setInterval(fetchMessages, 10000);
let menuIcon = document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar')
menuIcon.onclick=()=>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};
const firebaseConfig = {
apiKey: "AIzaSyXXXXXX...",
authDomain: "ibrahim-hatem.firebaseapp.com",
databaseURL: "https://ibrahim-hatem-default-rtdb.asia-southeast1.firebasedatabase.app/",
projectId: "ibrahim-hatem",
storageBucket: "ibrahim-hatem.appspot.com",
messagingSenderId: "1234567890",
appId: "1:1234567890:web:abcdef123456"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

document.getElementById("contactForm").addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let subject = document.getElementById("subject").value;
let message = document.getElementById("message").value;

push(ref(db,"messages"),{
name:name,
email:email,
phone:phone,
subject:subject,
message:message
});

document.getElementById("popup").style.display = "flex";

document.getElementById("contactForm").reset();

});
function closePopup(){
document.getElementById("popup").style.display="none";
}