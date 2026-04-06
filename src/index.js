import { displayAbout } from "./about.js";
import { displayHome } from "./home.js";
import { displayMenu } from "./menu.js";

const home = document.getElementById('home');
const menu = document.getElementById('menu');
const about = document.getElementById('about');

displayMenu();

home.addEventListener('click', ()=>{
    displayHome();
});

menu.addEventListener('click', ()=>{
    displayMenu();
})

about.addEventListener('click', ()=>{
    displayAbout();
})
