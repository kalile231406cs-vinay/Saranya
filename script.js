const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

const welcome = document.querySelector(".welcome");
const gallery = document.getElementById("gallery");
const finishScreen = document.getElementById("finishScreen");

const birthdayPhoto = document.getElementById("birthdayPhoto");
const quote = document.getElementById("quote");
const heartBurst = document.getElementById("heartBurst");
const music = document.getElementById("bgMusic");

const photos = [

"photos/photo2.png",
"photos/photo3.png",
"photos/photo4.png",
"photos/photo5.jpeg",
"photos/photo6.jpeg",
"photos/photo7.jpeg",
"photos/photo8.png",
"photos/photo1.png"

];

const quotes = [

"Like a beautiful flower, you make every place brighter. 🌸",

"Keep shining because your dreams are as beautiful as the stars. 🌌",

"True friendship always stays in the heart. ❤️",

"Roses are beautiful, but your kindness is even more beautiful. 🌹",

"Every memory with you is a masterpiece. ✏️",

"May your life always be surrounded by happiness and flowers. 🌺",

"You are truly one of a kind. ✨",

"Happy Birthday Saranya ❤️ Wishing you endless happiness."

];

let current = 0;
function typeWriter(text){

    quote.innerHTML = "";

    let i = 0;

    const typing = setInterval(function(){

        quote.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

        }

    },40);

}

startBtn.onclick = function(){

    welcome.style.display="none";

    gallery.style.display="flex";
    music.play();
    typeWriter(quotes[current]);

}
function createHeartBurst(){

    const hearts = ["❤️","💖","💕","💗","💝","💘"];

    for(let i = 0; i < 12; i++){

        const heart = document.createElement("div");

        heart.className = "burstHeart";

        heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

        heart.style.left = "50%";
        heart.style.top = "45%";

        heart.style.setProperty("--x",(Math.random()*300-150)+"px");
        heart.style.setProperty("--y",(Math.random()*300-150)+"px");

        heartBurst.appendChild(heart);

        setTimeout(function(){

            heart.remove();

        },1200);

    }

}
nextBtn.onclick = function(){

    birthdayPhoto.classList.add("fade");

    setTimeout(function(){

        current++;

       if(current >= photos.length){

    gallery.style.display = "none";

    finishScreen.style.display = "flex";

    return;

        }

        birthdayPhoto.src=photos[current];

        typeWriter(quotes[current]);

        birthdayPhoto.classList.remove("fade");

    },500);

}

const confetti = document.getElementById("confetti");

for (let i = 0; i < 100; i++) {

    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.style.left = Math.random() * 100 + "%";

    piece.style.backgroundColor =
        `hsl(${Math.random() * 360},100%,50%)`;

    piece.style.animationDelay = Math.random() * 5 + "s";

    confetti.appendChild(piece);

}
