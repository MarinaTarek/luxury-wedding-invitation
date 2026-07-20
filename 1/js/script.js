// ===============================
// Wedding Invitation
// ===============================

// Countdown
const weddingDate = new Date("December 25, 2026 18:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) return;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const d = document.getElementById("days");
    const h = document.getElementById("hours");
    const m = document.getElementById("minutes");
    const s = document.getElementById("seconds");

    if(d) d.textContent = days;
    if(h) h.textContent = hours;
    if(m) m.textContent = minutes;
    if(s) s.textContent = seconds;

},1000);


// ===============================
// Elements
// ===============================

const invitation = document.querySelector(".invitation");
const bow = document.querySelector(".bow");
const ribbon = document.querySelector(".ribbon");
const insideCard = document.querySelector(".inside-card");
const openBtn = document.getElementById("openBtn");
const loader = document.getElementById("loader");
const hero = document.querySelector(".hero");


// اخفاء المحتوى
gsap.set(insideCard,{
    opacity:0,
    y:30
});

gsap.set(hero,{
    opacity:0,
    scale:1.05
});


// ===============================
// المرحلة الأولى
// الضغط على الكارت
// ===============================

let opened = false;

invitation.addEventListener("click",()=>{

    if(opened) return;

    opened = true;

    const tl = gsap.timeline();

    tl.to(invitation,{
        scale:1.02,
        duration:.2,
        ease:"power1.out"
    })

    .to(bow,{
        y:-130,
        rotation:25,
        scale:1.15,
        duration:.85,
        ease:"back.out(1.9)"
    },"-=0.1")

    .to(ribbon,{
        scaleX:0,
        duration:.5,
        ease:"power2.in"
    },"-=0.5")

    .fromTo(insideCard,{
        opacity:0,
        y:30
    },{
        opacity:1,
        y:0,
        duration:.9,
        ease:"power3.out"
    },"-=0.3")

    .to(invitation,{
        scale:1,
        duration:.3,
        ease:"power1.out"
    },"-=0.6");

});


// ===============================
// المرحلة الثانية
// Open Invitation
// ===============================

openBtn.addEventListener("click",()=>{

    const tl = gsap.timeline();

    tl.to(loader,{
        opacity:0,
        duration:.8,
        ease:"power2.inOut"
    })

    .set(loader,{
        display:"none"
    })

    .fromTo(hero,{
        opacity:0,
        scale:1.08
    },{
        opacity:1,
        scale:1,
        duration:1.3,
        ease:"power3.out"
    })

    .fromTo(".hero-content > *",{
        opacity:0,
        y:24
    },{
        opacity:1,
        y:0,
        duration:.8,
        stagger:.12,
        ease:"power2.out"
    },"-=0.7");

});

// =======================
// Scroll Reveal
// =======================

const revealEls = document.querySelectorAll(".reveal, .reveal-scale");

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }

    });

},{
    threshold:0.15,
    rootMargin:"0px 0px -60px 0px"
});

revealEls.forEach((el) => revealObserver.observe(el));

// Stagger gallery items slightly for a richer cascade
document.querySelectorAll(".gallery-item").forEach((item, i) => {
    item.style.transitionDelay = (i * 0.08) + "s";
});

// =======================
// Floating Bow Animation
// =======================

gsap.to(".bow", {
    y: -8,
    duration: 1.8,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true
});
// =======================
// Shine Animation
// =======================

gsap.to(".shine", {
    x: 650,
    duration: 2,
    ease: "power1.inOut",
    repeat: -1,
    repeatDelay: 3
});
// =======================
// 3D Card Hover
// =======================

const card = document.querySelector(".invitation");

card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 16;
    const rotateX = ((y / rect.height) - 0.5) * -16;

    gsap.to(card, {
        rotateX,
        rotateY,
        duration: 0.4,
        ease: "power2.out"
    });

});

card.addEventListener("mouseleave", () => {

    gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out"
    });

});

// =======================
// Falling Flowers
// =======================

const flowers = document.getElementById("flowers");

function createFlower(){

    const flower = document.createElement("div");

    flower.classList.add("flower");

    flower.innerHTML = "🌸";

    flower.style.left = Math.random() * 100 + "vw";

    flower.style.animationDuration =
        (6 + Math.random() * 4) + "s";

    flower.style.fontSize =
        (18 + Math.random() * 18) + "px";

    flowers.appendChild(flower);

    setTimeout(()=>{
        flower.remove();
    },10000);

}

setInterval(createFlower,700);

// =======================
// Gallery Lightbox
// =======================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");
const galleryItems = document.querySelectorAll(".gallery-item img");

galleryItems.forEach((img) => {

    img.addEventListener("click", () => {

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add("active");

    });

});

function closeLightbox(){
    lightbox.classList.remove("active");
    lightboxImg.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (e) => {
    if(e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
    if(e.key === "Escape") closeLightbox();
});

// =======================
// Golden Sparkles
// =======================

const sparkles = document.getElementById("sparkles");

function createSparkle(){

    const s = document.createElement("div");

    s.className = "sparkle";

    // نخليها حوالين الكارت
    const x = window.innerWidth / 2 + (Math.random() * 450 - 225);
    const y = window.innerHeight / 2 + (Math.random() * 650 - 325);

    s.style.left = x + "px";
    s.style.top = y + "px";

    s.style.animationDuration =
        (2 + Math.random() * 2) + "s";

    sparkles.appendChild(s);

    setTimeout(()=>{
        s.remove();
    },4000);

}

setInterval(createSparkle,180);