// Typewriter
const text = "Every beat of my heart belongs to you ❤️";
let i = 0;
function typeWriter(){
    if(i < text.length){
        document.getElementById("typeText").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter,80);
    }
}
typeWriter();

// Countdown
const target = new Date("2026-01-11").getTime();
setInterval(()=>{
    const now = new Date().getTime();
    const d = target - now;
    const days = Math.floor(d/(1000*60*60*24));
    document.getElementById("countdown").innerText = 
         days + " Days to go ❤️";
},1000);

// Gift
function openGift(){
    document.getElementById("giftText").innerHTML =
        "🎁 For Ansh  💖<br><br>" +
        "In your eyes, I see the moonlight,<br>" +
        "in your heart, I found my home. ✨<br><br>" +
        "Forever yours ❤️";
}

// Music
const music = document.getElementById("bgMusic");
function toggleMusic(){
    music.paused ? music.play() : music.pause();
}

// Hearts animation
setInterval(()=>{
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "❤️";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.fontSize = Math.random()*20 + 15 + "px";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),6000);
},500);
