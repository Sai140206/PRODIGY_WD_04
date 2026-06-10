// Typing Animation

const words = [
"Java Developer",
"Computer Engineering Student",
"Software Enthusiast"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect(){

currentWord = words[i];

if(!isDeleting){
document.getElementById("typing").textContent =
currentWord.substring(0,j++);
}else{
document.getElementById("typing").textContent =
currentWord.substring(0,j--);
}

if(j === currentWord.length+1){
isDeleting = true;
setTimeout(typeEffect,1000);
return;
}

if(j === 0){
isDeleting = false;
i = (i+1)%words.length;
}

setTimeout(typeEffect,isDeleting ? 60 : 120);

}

typeEffect();


// Scroll Reveal

window.addEventListener("scroll",()=>{

document.querySelectorAll(".reveal").forEach(el=>{

let top = el.getBoundingClientRect().top;

if(top < window.innerHeight - 100){
el.classList.add("active");
}

});

});

// Mobile Menu

const menuBtn =
document.querySelector(".menu-btn");

const navLinks =
document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit",(e)=>{

e.preventDefault();

let name =
document.getElementById("name").value.trim();

let email =
document.getElementById("email").value.trim();

let subject =
document.getElementById("subject").value.trim();

let message =
document.getElementById("message").value.trim();

if(
name==="" ||
email==="" ||
subject==="" ||
message===""){
alert("Please fill all fields");
return;
}

let emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(email)){
alert("Invalid Email");
return;
}

alert("Message Sent Successfully");

});

// Back To Top

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){
topBtn.style.display="block";
}else{
topBtn.style.display="none";
}

});

topBtn.onclick = ()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

};

// Active Navbar

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top = section.offsetTop-150;

if(scrollY >= top){
current = section.id;
}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.href.includes(current)){
link.classList.add("active");
}

});

});