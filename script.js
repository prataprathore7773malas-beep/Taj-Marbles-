/*=========================================
TAJ MARBLES
SCRIPT.JS PART 1
Navbar • Mobile Menu • Sticky Header
=========================================*/



/*==============================
SELECTORS
==============================*/

const header = document.querySelector("header");
const mobileMenu = document.querySelector(".mobile-menu");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");





/*==============================
STICKY HEADER
==============================*/

window.addEventListener("scroll", () => {

if(window.scrollY > 80){

header.style.background = "rgba(255,255,255,.98)";

header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";

}

else{

header.style.background = "rgba(255,255,255,.95)";

header.style.boxShadow = "none";

}

});






/*==============================
MOBILE MENU
==============================*/

mobileMenu.addEventListener("click",()=>{

nav.classList.toggle("showMenu");

if(nav.classList.contains("showMenu")){

mobileMenu.innerHTML='<i class="fa-solid fa-xmark"></i>';

}

else{

mobileMenu.innerHTML='<i class="fa-solid fa-bars"></i>';

}

});







/*==============================
CLOSE MENU
==============================*/

navLinks.forEach(link=>{

link.addEventListener("click",()=>{

nav.classList.remove("showMenu");

mobileMenu.innerHTML='<i class="fa-solid fa-bars"></i>';

});

});







/*==============================
SMOOTH SCROLL
==============================*/

navLinks.forEach(anchor=>{

anchor.addEventListener("click",function(e){

const target=this.getAttribute("href");

if(target.startsWith("#")){

e.preventDefault();

document.querySelector(target).scrollIntoView({

behavior:"smooth"

});

}

});

});







/*==============================
ACTIVE NAVIGATION
==============================*/

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-180;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});







/*==============================
HEADER FADE
==============================*/

window.addEventListener("load",()=>{

header.style.opacity="0";

header.style.transform="translateY(-40px)";

setTimeout(()=>{

header.style.transition=".7s";

header.style.opacity="1";

header.style.transform="translateY(0)";

},200);

});







/*==============================
BUTTON RIPPLE
==============================*/

const buttons=document.querySelectorAll(".primary-btn,.secondary-btn,.product-btn");

buttons.forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transform="translateY(-4px)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="translateY(0px)";

});

});







/*==============================
PRELOAD IMAGES
==============================*/

const images=[

"hero.jpeg",

"about.jpeg",

"logo.jpeg",

"alpin-granite.jpeg",

"bronze-amani.jpeg",

"renoir-marble.jpeg",

"xposed-concrete.jpeg",

"vulcano-crystal.jpeg",

"nickel-granite.jpeg"

];

images.forEach(src=>{

const img=new Image();

img.src=src;

});/*=========================================
TAJ MARBLES
SCRIPT.JS PART 2
Counter • FAQ • Scroll Top • Gallery
=========================================*/



/*==============================
COUNTER ANIMATION
==============================*/

const counters = document.querySelectorAll(".counter-box h2");

const counterObserver = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target;

const target = parseInt(counter.innerText);

let count = 0;

const speed = target / 120;

const updateCounter = ()=>{

count += speed;

if(count < target){

counter.innerText = Math.ceil(count) + "+";

requestAnimationFrame(updateCounter);

}else{

if(target == 100){

counter.innerText = "100%";

}else{

counter.innerText = target + "+";

}

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

},{threshold:.5});

counters.forEach(counter=>{

counterObserver.observe(counter);

});






/*==============================
FAQ ACCORDION
==============================*/

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

const question=item.querySelector(".faq-question");

const answer=item.querySelector(".faq-answer");

const icon=item.querySelector("i");

question.addEventListener("click",()=>{

faqItems.forEach(other=>{

if(other!==item){

other.querySelector(".faq-answer").style.display="none";

other.querySelector("i").classList.replace("fa-minus","fa-plus");

}

});

if(answer.style.display==="block"){

answer.style.display="none";

icon.classList.replace("fa-minus","fa-plus");

}

else{

answer.style.display="block";

icon.classList.replace("fa-plus","fa-minus");

}

});

});






/*==============================
SCROLL TO TOP
==============================*/

const scrollBtn=document.getElementById("scrollTop");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

scrollBtn.style.display="flex";

}

else{

scrollBtn.style.display="none";

}

});

scrollBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});






/*==============================
GALLERY LIGHTBOX
==============================*/

const galleryImages=document.querySelectorAll(".gallery-item img");

const lightbox=document.createElement("div");

lightbox.id="lightbox";

document.body.appendChild(lightbox);

galleryImages.forEach(image=>{

image.addEventListener("click",()=>{

lightbox.classList.add("active");

const img=document.createElement("img");

img.src=image.src;

while(lightbox.firstChild){

lightbox.removeChild(lightbox.firstChild);

}

lightbox.appendChild(img);

});

});

lightbox.addEventListener("click",()=>{

lightbox.classList.remove("active");

});






/*==============================
SCROLL REVEAL
==============================*/

const revealElements=document.querySelectorAll(

".product-card,.review-card,.gallery-item,.service-card,.why-card,.process-box,.contact-box"

);

const revealObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{threshold:.15});

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition=".8s ease";

revealObserver.observe(el);

});






/*==============================
PRODUCT FILTER
==============================*/

const filterButtons=document.querySelectorAll(".product-filter button");

const products=document.querySelectorAll(".product-card");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

filterButtons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter=button.innerText.toLowerCase();

products.forEach(card=>{

const title=card.querySelector("h3").innerText.toLowerCase();

if(filter==="all"){

card.style.display="block";

}

else if(title.includes(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

});






/*==============================
FLOATING BUTTON EFFECT
==============================*/

const floatingButtons=document.querySelectorAll(

".floating-whatsapp,.floating-call"

);

floatingButtons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.12)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

}); 
