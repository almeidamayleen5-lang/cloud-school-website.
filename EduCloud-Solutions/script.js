//==============================
// Smooth Animation
//==============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

sections.forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

//==============================
// Header Effect
//==============================

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

if(window.scrollY>50){

header.style.padding="16px 9%";
header.style.boxShadow="0 15px 35px rgba(0,0,0,.08)";

}else{

header.style.padding="22px 9%";
header.style.boxShadow="0 8px 25px rgba(0,0,0,.05)";

}

});

//==============================
// Counter Animation
//==============================

const counters=document.querySelectorAll(".stat h2");

counters.forEach(counter=>{

const update=()=>{

const target=counter.innerText;

if(isNaN(target)) return;

const value=+counter.innerText;

const increment=Math.ceil(target/40);

if(value<target){

counter.innerText=value+increment;

setTimeout(update,40);

}

};

update();

});