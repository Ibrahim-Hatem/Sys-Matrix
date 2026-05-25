


let menuIcon = document.querySelector('#menu-icon');
let navbar=document.querySelector('.navbar')
menuIcon.onclick=()=>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};
let section = document.querySelectorAll('section');
let navLink = document.querySelectorAll('header nav a');

window.onscroll = () => {

    section.forEach(sec => {

        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height){

            navLink.forEach(links =>{
                links.classList.remove('active');
            });

            document
            .querySelector('header nav a[href*="' + id + '"]')
            .classList.add('active');

        }

    });

};
window.addEventListener("scroll", ()=>{
console.log("scrolling");
});
let header = document.querySelector('header');

window.addEventListener("scroll", () => {
    header.classList.toggle('sticky', window.scrollY > 100);
});

ScrollReveal({
    reset:true,
    distance:'80px',
    duration:2000,
    delay:200
});
ScrollReveal().reveal('.home-content, .heading' ,{ origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form'  ,{ origin: 'bottom'});
ScrollReveal().reveal('.home-content h1 , .about-img , .un ',{ origin: 'left'});
ScrollReveal().reveal('.home-content p , .about-content,.nn ',{ origin: 'right'});

const typed = new Typed('.typing',{
  strings: ['Dr: El Hussin Tawfieq','Team: Sys Matrix','Borg El Arab Technological University',],
    typeSpeed: 100,
    backSpeed:100,
    backDelay:1000,
    loop: true
});


document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();  // يمنع الريفرش

    // خذ القيم من الفورم
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;

    // ابعت الرسالة للـ Firebase
    push(ref(db, "messages"), { name, email, phone, subject, message })
        .then(() => {
            // نظف الفورم
            document.getElementById("contactForm").reset();

            // اعرض الـ Popup
            document.getElementById("popup").style.display = "flex";
        })
        .catch((err) => {
            alert("حدث خطأ: " + err);
        });
});

// دالة لإغلاق الـ Popup
function closePopup() {
    document.getElementById("popup").style.display = "none";
}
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
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault(); // يمنع الريفرش

    const templateParams = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams, 'YOUR_PUBLIC_KEY')
        .then(function(response) {
            console.log('Message sent!', response.status, response.text);
            document.getElementById("popup").style.display = "flex";
            document.getElementById("contactForm").reset();
        }, function(error) {
            console.log('FAILED...', error);
        });
});