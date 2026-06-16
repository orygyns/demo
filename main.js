/* ==========================================
   IBACO MAIN JS
   Premium UI Interactions
========================================== */

/* =========================
   NAVBAR SCROLL EFFECT
========================= */

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        navbar.classList.add('navbar-scrolled');

    } else {

        navbar.classList.remove('navbar-scrolled');

    }

});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
'.reveal, .flavour-card, .highlight-card, .testimonial, .gallery img'
);

const revealObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add('active');

revealObserver.unobserve(entry.target);

}

});

},

{
threshold:0.15
}

);

revealElements.forEach(el=>{

revealObserver.observe(el);

});

/* =========================
   COUNTER ANIMATION
========================= */

const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter = entry.target;

const target = +counter.dataset.target;

let current = 0;

const increment = target / 100;

const updateCounter = () => {

current += increment;

if(current < target){

counter.innerText = Math.floor(current);

requestAnimationFrame(updateCounter);

}else{

counter.innerText = target.toLocaleString();

}

};

updateCounter();

counterObserver.unobserve(counter);

}

});

},

{
threshold:0.5
}

);

counters.forEach(counter=>{

counterObserver.observe(counter);

});

/* =========================
   SMOOTH PAGE FADE-IN
========================= */

window.addEventListener('load', () => {

document.body.classList.add('loaded');

});

/* =========================
   PARALLAX HERO
========================= */

const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {

if(hero){

hero.style.backgroundPositionY =
`${window.scrollY * 0.4}px`;

}

});

/* =========================
   NEWSLETTER FORM
========================= */

const newsletterForm =
document.querySelector('.newsletter form');

if(newsletterForm){

newsletterForm.addEventListener('submit', (e)=>{

e.preventDefault();

alert(
'Thank you for subscribing to Ibaco updates!'
);

newsletterForm.reset();

});

}

/* =========================
   CONTACT FORM
========================= */

const contactForm =
document.querySelector('#contactForm');

if(contactForm){

contactForm.addEventListener('submit',(e)=>{

e.preventDefault();

alert(
'Thank you! Your message has been received.'
);

contactForm.reset();

});

}

/* =========================
   FRANCHISE FORM
========================= */

const franchiseForm =
document.querySelector('#franchiseForm');

if(franchiseForm){

franchiseForm.addEventListener('submit',(e)=>{

e.preventDefault();

alert(
'Thank you for your interest. Our team will contact you shortly.'
);

franchiseForm.reset();

});

}

/* =========================
   FLAVOUR SEARCH
========================= */

const searchInput =
document.getElementById('searchInput');

if(searchInput){

searchInput.addEventListener('keyup', function(){

const value =
this.value.toLowerCase();

document
.querySelectorAll('.flavour-item')
.forEach(item=>{

const text =
item.innerText.toLowerCase();

item.style.display =
text.includes(value)
? 'block'
: 'none';

});

});

}

/* =========================
   STORE SEARCH
========================= */

const storeSearch =
document.getElementById('storeSearch');

if(storeSearch){

storeSearch.addEventListener('keyup', function(){

const value =
this.value.toLowerCase();

document
.querySelectorAll('.store-card')
.forEach(card=>{

const text =
card.innerText.toLowerCase();

card.style.display =
text.includes(value)
? 'block'
: 'none';

});

});

}

/* =========================
   FAQ ACCORDION ICON
========================= */

document
.querySelectorAll('.accordion-button')
.forEach(button=>{

button.addEventListener('click',()=>{

setTimeout(()=>{

document
.querySelectorAll('.accordion-button')
.forEach(btn=>{

btn.classList.remove('faq-active');

});

if(
!button.classList.contains('collapsed')
){

button.classList.add('faq-active');

}

},100);

});

});

/* =========================
   FLAVOUR MODAL
========================= */

window.showFlavour = (
title,
desc,
image
)=>{

const modalTitle =
document.getElementById('modalTitle');

const modalDesc =
document.getElementById('modalDesc');

const modalImg =
document.getElementById('modalImg');

if(modalTitle){

modalTitle.innerText = title;

}

if(modalDesc){

modalDesc.innerText = desc;

}

if(modalImg){

modalImg.src = image;

}

};

/* =========================
   BACK TO TOP BUTTON
========================= */

const backToTop =
document.getElementById('backToTop');

if(backToTop){

window.addEventListener('scroll',()=>{

if(window.scrollY > 500){

backToTop.classList.add('show');

}else{

backToTop.classList.remove('show');

}

});

backToTop.addEventListener('click',()=>{

window.scrollTo({

top:0,
behavior:'smooth'

});

});

}

/* =========================
   APPLE STYLE REVEAL
========================= */

const appleSections =
document.querySelectorAll('.apple-reveal');

const appleObserver =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add('visible');

}

});

},

{
threshold:0.2
}

);

appleSections.forEach(section=>{

appleObserver.observe(section);

});

/* =========================
   CURRENT YEAR
========================= */

const year =
document.getElementById('currentYear');

if(year){

year.innerText =
new Date().getFullYear();

}