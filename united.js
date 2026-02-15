const humberger = document.querySelector('.hamburger');
const navLinks =document.querySelector('.nav-links');
let menuOpen = false;

humberger.addEventListener('click', () => {
    if(menuOpen == false){
        navLinks.style.display = "block";
        menuOpen = true;
        
    }

    else if (menuOpen == true){
        navLinks.style.display = "none";
        menuOpen = false;
    }
});