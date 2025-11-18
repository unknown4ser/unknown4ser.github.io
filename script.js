function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0"; 
  heart.style.fontSize = Math.random() * 20 + 20 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";
  
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}

//"Yes" button action
function sayYes() {
  document.getElementById("question-box").style.display = "none";
  document.getElementById("response").style.display = "block";
  setInterval(createHeart, 400);
  const music = document.getElementById("bgMusic");
  music.play();
}

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
let hoverCount = 0;
const DISAPPEAR_THRESHOLD = 10;
const SIZE_INCREMENT = 10;
noBtn.addEventListener("mouseover", changeButtonSizes);

//Function to Change Sizes and Check Counter
function changeButtonSizes() {
    hoverCount++; // Increment the counter every time the function runs

    // Check if the disappearance threshold has been reached
    if (hoverCount >= DISAPPEAR_THRESHOLD) {
        noBtn.style.opacity = '0'; // Make the "No" button completely invisible and remove it
        noBtn.removeEventListener("mouseover", changeButtonSizes); // Remove the event listener so the function stops running
        // Use a timeout to fully remove the element after the fade out
        setTimeout(() => {
            noBtn.remove();
        }, 500); 

    } else {
        // --- 2. Shrink and Grow Logic (Runs for the first 9 hovers) ---
        // Make the "Yes" button bigger
        let currentYesSize = parseInt(window.getComputedStyle(yesBtn).fontSize) || 16;
        yesBtn.style.fontSize = `${currentYesSize + SIZE_INCREMENT}px`;
        yesBtn.style.padding = '15px 30px'; 

        // Make the "No" button smaller (fixed size reduction per hover)
        let currentNoSize = parseInt(window.getComputedStyle(noBtn).fontSize) || 16; 
        noBtn.style.fontSize = `${currentNoSize - (SIZE_INCREMENT - 5)}px`; // Shrink it slightly less than 'Yes' grows
        
        // Also reduce padding
        let currentPadding = parseInt(window.getComputedStyle(noBtn).paddingTop) || 10;
        noBtn.style.padding = `${Math.max(5, currentPadding - 1)}px ${Math.max(10, currentPadding - 2)}px`;
    }
}

//Navigation sidebar
function showSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'flex'
}

function hideSidebar(){
    const sidebar = document.querySelector('.sidebar')
    sidebar.style.display = 'none'
}

//Button View Stall
function showBio(){
    window.location.href = "biodata.html";
}

// Initialize Swiper
var swiper = new Swiper(".mySwiper", {
    spaceBetween: 20,
    centeredSlides: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    loop: true,
});