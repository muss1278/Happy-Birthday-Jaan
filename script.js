console.log("SCRIPT VERSION - JULY 4");
const sparkleContainer = document.getElementById("sparkles");

for (let i = 0; i < 80; i++) {

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle");

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";

    sparkle.style.animationDelay = Math.random() * 3 + "s";

    sparkleContainer.appendChild(sparkle);

}const heartContainer = document.getElementById("hearts");

for (let i = 0; i < 25; i++) {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (12 + Math.random() * 20) + "px";

    heart.style.animationDuration = (12 + Math.random() * 10) + "s";

    heart.style.animationDelay = Math.random() * 5 + "s";

    heartContainer.appendChild(heart);
    
}const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});// Password Screen
const hero = document.querySelector(".hero");
const beginButton = document.querySelector(".hero button");
const passwordScreen = document.querySelector(".password-screen");

beginButton.addEventListener("click", function () {

   // hero.style.display = "none";   // Hide homepage

    passwordScreen.style.display = "flex";

    setTimeout(() => {

        passwordScreen.style.opacity = "1";
        passwordScreen.style.visibility = "visible";

    }, 10);

});
;const unlockButton = document.getElementById("unlockBtn");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error-message");

unlockButton.addEventListener("click", function () {

    if (passwordInput.value === "23JUNE2026") {

        errorMessage.textContent = "";

const letterSection = document.querySelector(".letter-section");

passwordScreen.style.opacity = "0";

setTimeout(() => {

    passwordScreen.style.display = "none";

    letterSection.style.display = "flex";
    const letter = document.querySelector(".letter");

setTimeout(() => {
    letter.classList.add("show");
}, 150);

    window.scrollTo({
        top: letterSection.offsetTop,
        behavior: "smooth"
    });

},800);
    } else {

        errorMessage.textContent = "Wrong password 💔";

    }

});const letterHearts = document.querySelector(".letter-hearts");

for(let i=0;i<12;i++){

    const heart = document.createElement("div");

    heart.className="mini-heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"%";

    heart.style.top=Math.random()*100+"%";

    heart.style.animationDelay=Math.random()*5+"s";

    letterHearts.appendChild(heart);

}const letterSparkles = document.querySelector(".letter-sparkles");

for(let i = 0; i < 140; i++){

    const sparkle = document.createElement("div");

    sparkle.classList.add("letter-sparkle");

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 5 + 1;

    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    if(Math.random() > 0.85){
    sparkle.classList.add("big");
}

    sparkle.style.animationDelay = Math.random() * 4 + "s";

    letterSparkles.appendChild(sparkle);
}for(let i = 0; i < 160; i++){

    const star = document.createElement("div");
    const size = Math.random() * 4 + 2;

    star.style.fontSize = size + "px";
    star.style.opacity = Math.random() * 0.8 + 0.2;
    star.className = "star-sparkle";

    star.innerHTML = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 5 + "s";

    letterSparkles.appendChild(star);

};
const passwordHeartContainer = document.querySelector(".password-hearts");

for(let i = 0; i < 28; i++){

    const heart = document.createElement("div");

    heart.classList.add("password-heart");

    const hearts = ["♡","♥","❤"];

    heart.innerHTML =
    hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (10 + Math.random() * 28) + "px";

    heart.style.animationDuration = (10 + Math.random() * 8) + "s";

    heart.style.animationDelay = Math.random() * 8 + "s";

    passwordHeartContainer.appendChild(heart);
    const colors = [

"#ff9fc9",

"#ff7eb7",

"#ffd6ea",

"#ffc0cb"

];

heart.style.color =
colors[Math.floor(Math.random()*colors.length)];
if(Math.random()>0.5){

    heart.style.textShadow = `
        0 0 10px ${heart.style.color},
        0 0 25px ${heart.style.color}
    `;

}
}
const shootingContainer = document.querySelector(".shooting-stars");

if (shootingContainer) {

    for (let i = 0; i < 1; i++) {

        const star = document.createElement("div");

        star.className = "shooting-star";

        star.style.top = Math.random() * 35 + "%";
        star.style.left = Math.random() * 30 + "%";

        star.style.animationDelay = Math.random() * 2 + "s";

        shootingContainer.appendChild(star);
    }

}
const passwordSparkles = document.querySelector(".password-sparkles");

for(let i = 0; i < 160; i++){

    const sparkle = document.createElement("div");

    sparkle.classList.add("password-sparkle");

    sparkle.style.left = Math.random() * 100 + "%";
    sparkle.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 2 + 1;

    sparkle.style.width = size + "px";
    sparkle.style.height = size + "px";

    sparkle.style.animationDelay = Math.random() * 4 + "s";

    passwordSparkles.appendChild(sparkle);


}
const openMemories = document.getElementById("openMemories");
const memoryMusic = document.getElementById("memoryMusic");
const letterSection = document.querySelector(".letter-section");
const memoriesSection = document.querySelector(".memories-section");
const reasonsSection = document.querySelector(".reasons-section");
const countdownSection = document.querySelector(".countdown-section");
const finalSection = document.querySelector(".final-section");
console.log(openMemories);
console.log(letterSection);
console.log(memoriesSection);

if (openMemories && letterSection && memoriesSection) {

    openMemories.addEventListener("mousedown", () => {
    console.log("MOUSEDOWN");
});

openMemories.addEventListener("click", () => {
    console.log("CLICK");

      
        letterSection.style.opacity = "0";

        setTimeout(() => {

            letterSection.style.display = "none";

            memoriesSection.style.display = "flex";
            memoryMusic.volume = 0;
            memoryMusic.currentTime = 29;
            memoryMusic.play(30);
            let volume = 0;

const fadeMusic = setInterval(() => {

    if(volume < 0.4){

        volume += 0.02;

        memoryMusic.volume = volume;

    }else{

        clearInterval(fadeMusic);

    }

},40);
const memoryCard = document.querySelector(".memory-card");

setTimeout(() => {

    memoryCard.classList.add("show");

}, 300);
            setTimeout(() => {

                memoriesSection.style.opacity = "1";

            }, 20);

        }, 800);

    });

}
const memories = [

{
    image: "images/photo1.jpg",
    caption: "The day everything changed.❤️"

},

{
    image: "images/photo2.jpg",
    caption: "I still remember how happy I felt that day.💕"
},

{
    image: "images/photo3.jpg",
    caption: "The gajrey you bought for me for the first time. Next time I want you to help me to wear gajrey in my hands🌸"
},

{
    image: "images/photo4.jpg",
    caption: "My rubberband in your hand make me feel more happier❤️✨"
},

{
    image: "images/photo5.jpg",
    caption: "My favourite picture of you. Where you look mine💓"
}

];
let currentMemory = 0;
const memoryImage = document.getElementById("memoryImage");
const memoryCaption = document.getElementById("memoryCaption");
const nextMemory = document.getElementById("nextMemory");
nextMemory.addEventListener("click", () => {
console.log("CLICK WORKED");
    // If we're already on the "Things I Love About You" button,
    // open the next section.
    if (nextMemory.textContent === "Things I Love About You.❤️") {

        memoriesSection.style.opacity = "0";

        setTimeout(() => {

            memoriesSection.style.display = "none";

            reasonsSection.style.display = "flex";

            setTimeout(() => {

                reasonsSection.style.opacity = "1";

            }, 20);

        }, 800);

        return;
    }

    // If we're already on the last memory,
    // don't try to load another image.
    if (currentMemory >= memories.length - 1) {
        return;
    }

    const memoryCard = document.querySelector(".memory-card");

    memoryCard.classList.remove("fade-in");
    memoryCard.classList.add("fade-out");

    setTimeout(() => {

        currentMemory++;

        const nextImage = new Image();

        nextImage.src = memories[currentMemory].image;

        nextImage.onload = () => {

            memoryImage.src = nextImage.src;

            memoryCaption.textContent =
                memories[currentMemory].caption;

            createHeartBurst();

            memoryCard.classList.remove("fade-out");

            void memoryCard.offsetWidth;

            memoryCard.classList.add("fade-in");

            memoryImage.classList.remove("landscape", "portrait");

            memoryImage.classList.add(memories[currentMemory].type);

            // Last memory reached
            if (currentMemory === memories.length - 1) {

        
                    if (nextMemory.textContent =
                        "Things I Love About You.❤️"){
            
                    console.log("OPENING REASONS"); }

                }
        };

    }, 600);

});
const memoryStars = document.querySelector(".memory-stars");

for(let i=0;i<120;i++){

    const star = document.createElement("div");

    star.className = "memory-star";

    star.innerHTML = "✦";

    star.style.left = Math.random()*100 + "%";
    star.style.top = Math.random()*100 + "%";

    star.style.fontSize = (2 + Math.random()*4) + "px";

    star.style.animationDelay = Math.random()*5 + "s";

    memoryStars.appendChild(star);

}
const memoryHeartContainer =
document.querySelector(".memory-hearts");

for(let i = 0; i < 16; i++){

    const heart = document.createElement("div");

    heart.classList.add("memory-heart");

    const hearts = ["♡","♥","❤"];

    heart.innerHTML =
    hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left =
    Math.random()*100 + "%";

    heart.style.fontSize =
    (10 + Math.random()*16) + "px";

    heart.style.animationDuration =
    (16 + Math.random()*10) + "s";

    heart.style.animationDelay =
    Math.random()*12 + "s";

    const colors = [

        "#ffb6d9",
        "#ff9fc9",
        "#ffd6ea",
        "#ffc7de"

    ];

    heart.style.color =
    colors[Math.floor(Math.random()*colors.length)];

    memoryHeartContainer.appendChild(heart);

}
function createHeartBurst(){

    const container =
    document.querySelector(".memory-float-hearts");

    for(let i=0;i<3;i++){

        const heart =
        document.createElement("div");

        heart.className = "float-heart";

        heart.innerHTML = "❤";

        heart.style.left =
        (47 + Math.random()*8) + "%";

        heart.style.top =
        (42 + Math.random()*12) + "%";

        heart.style.animationDelay =
        (i*0.15) + "s";

        container.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },2200);

    }

}
const reasons = [

"❤️ I love how safe and comfortable I feel whenever I'm with you. I never feel this comfortable with someone else I always feel nervous and unsafe but, YOU'RE DIFFERENT MY JAAN. Even in our first meet I feel so comfortable and thank you to make me feel this much safer and comfortable with you.",

"🌸 I love your eyes so much. They always makes my day brighter. They are like ocean for me, for which I would love to immersed in them for the rest of my life.",

"💕 I love that you always come back to me after every fight. And now i'm sure you will never leave me because you're the person who never breaks committment. I hope we'll end up together.",

"✨ I love how you make even ordinary moments feel special. I feel so happy with you Jan. The best moments of my day is when I talk to you even, I love waiting for your one messesge. I love to see your text everymorning. One day Insha'Allah I'll see you on my side everymorning. I love everything related to you.!!",

"💘 I love that I can truly be myself with you. No filter, No makeup just me, myself. Even in sleepy face I know you will choose me & love me at any cost just like I do.",

"🌙 I love your kindness and the way you care about people. You don't know how to show care, but I know you care for me alot. Before I can't understand but now after knowing you I know what place I hold in Your Heart.",

"💖 I love how peaceful my heart feels when I'm talking to you. So on your especial day I make this small website not perfect but made with my full heart. I want you to feel especial not only this day but every other day I love you alot baby and I want to see you happy either with me or without me just be happy janu.",

"💋 I will love you till my last breath even if you leave me. I want to see you successful in everything in your life. And even if you not I will always be staying with you we will grow together and make things work together. I love you with the deepest corner of my heart, I want you, not only in this dunyah, but also in Jannah.",

"💞 I Love how you stay strong in everything and if not, you simply run to me like a baby and hug me till you feel normal. I love this.",

"💗 I love your sleepy voice especially when you say 'STRAWBERRYYYY' in your sleepy voice and show me love unconsciousally without knowing what you're saying Its always make me blush so hard.",

"I LOVE YOU.❤️"

];
const reasonText =
document.getElementById("reasonText");

const nextReason =
document.getElementById("nextReason");

const noteNumber =
document.getElementById("noteNumber");

let currentReason = 0;
reasonText.textContent =
reasons[currentReason];

reasonText.style.opacity = "1";
nextReason.addEventListener("click", () => {

    // LAST NOTE → OPEN COUNTDOWN
    if (currentReason === reasons.length - 1) {

        reasonsSection.style.opacity = "0";

        setTimeout(() => {

            reasonsSection.style.display = "none";

            countdownSection.style.display = "flex";

            setTimeout(() => {

                countdownSection.style.opacity = "1";

            },20);

        },800);

        return;
    }

    reasonText.style.opacity = "0";

    setTimeout(() => {

        currentReason++;

        reasonText.textContent = reasons[currentReason];

        noteNumber.textContent =
        String(currentReason + 1).padStart(2,"0");

        reasonText.style.opacity = "1";

    },400);

});

const reasonHeartContainer =
document.querySelector(".reasons-floating-hearts");

if (reasonHeartContainer) {

    for (let i = 0; i < 12; i++) {

        const heart = document.createElement("div");

        heart.className = "reason-heart";

        heart.innerHTML = "❤";

        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (12 + Math.random() * 12) + "px";
        heart.style.animationDuration = (20 + Math.random() * 20) + "s";
        heart.style.animationDelay = Math.random() * 5 + "s";

        reasonHeartContainer.appendChild(heart);
    }

}
const reasonSparkleContainer =
document.querySelector(".reasons-sparkles");
for(let i=0;i<40;i++){

    const s=document.createElement("div");

    s.className="reason-sparkle";

    s.innerHTML="✦";

    s.style.left=
    Math.random()*100+"%";

    s.style.top=
    Math.random()*100+"%";

    s.style.fontSize=
    (3+Math.random()*5)+"px";

    s.style.animationDelay=
    Math.random()*4+"s";

    reasonSparkleContainer.appendChild(s);

}
const reasonStars =
document.querySelector(".reasons-stars");

if(reasonStars){

    for(let i=0;i<80;i++){

        const star =
        document.createElement("div");

        star.className="reason-star";

        star.innerHTML="✦";

        star.style.left=
        Math.random()*100+"%";

        star.style.top=
        Math.random()*100+"%";

        star.style.fontSize=
        (2+Math.random()*4)+"px";

        star.style.animationDelay=
        Math.random()*4+"s";

        reasonStars.appendChild(star);

    }

}
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const startDate = new Date("2026-02-03T00:00:00");

function updateCountdown(){

    const now = new Date();

    const diff = now - startDate;

    const totalSeconds = Math.floor(diff / 1000);

    const day = Math.floor(totalSeconds / (60 * 60 * 24));

    const hour = Math.floor((totalSeconds % (60 * 60 * 24)) / 3600);

    const minute = Math.floor((totalSeconds % 3600) / 60);

    const second = totalSeconds % 60;

    days.textContent = String(day).padStart(3,"0");

    hours.textContent = String(hour).padStart(2,"0");

    minutes.textContent = String(minute).padStart(2,"0");

    seconds.textContent = String(second).padStart(2,"0");

}

updateCountdown();

setInterval(updateCountdown,1000);
const countdownStars =
document.querySelector(".countdown-stars");

for(let i=0;i<80;i++){

    const star=document.createElement("span");

    star.className="star";

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*4+"s";

    countdownStars.appendChild(star);

}
const countdownSparkles =
document.querySelector(".countdown-sparkles");

setInterval(()=>{

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=Math.random()*100+"%";

    sparkle.style.top=Math.random()*100+"%";

    countdownSparkles.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },2000);

},350);
const countdownHearts =
document.querySelector(".countdown-hearts");

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="float-heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=
    (12+Math.random()*18)+"px";

    countdownHearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

},900);
const openFinal =
document.getElementById("openFinal");
openFinal.addEventListener("click", () => {

    countdownSection.style.opacity = "0";

    setTimeout(() => {

        countdownSection.style.display = "none";

        finalSection.style.display = "flex";

        setTimeout(() => {

            finalSection.style.opacity = "1";

        },20);

    },800);

});
const finalStars = document.querySelector(".final-stars");

for(let i=0;i<120;i++){

    const star=document.createElement("div");

    star.className="final-star";

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*4+"s";

    finalStars.appendChild(star);
}
const finalSparkles=document.querySelector(".final-sparkles");

setInterval(()=>{

    const sparkle=document.createElement("div");

    sparkle.className="final-sparkle";

    sparkle.style.left=Math.random()*100+"%";
    sparkle.style.top=Math.random()*100+"%";

    finalSparkles.appendChild(sparkle);

    setTimeout(()=>sparkle.remove(),3000);

},350);
const finalHearts=document.querySelector(".final-hearts");

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="final-heart-float";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"%";

    heart.style.fontSize=(12+Math.random()*18)+"px";

    heart.style.animationDuration=(5+Math.random()*4)+"s";

    finalHearts.appendChild(heart);

    setTimeout(()=>heart.remove(),9000);

},900);
const endingSection =
document.querySelector(".ending-section");

const bigHeart =
document.querySelector(".big-heart");

const endingTitle =
document.querySelector(".ending-title");

const endingSubtitle =
document.querySelector(".ending-subtitle");

const endingInfinity =
document.querySelector(".ending-infinity");

const finishStory = document.getElementById("finishStory");
const loveScreen = document.querySelector(".love-screen");

finishStory.addEventListener("click",()=>{

    finalSection.style.opacity="0";

    setTimeout(()=>{

        finalSection.style.display="none";

        loveScreen.style.display="flex";

        setTimeout(()=>{

            loveScreen.style.opacity="1";

            loveScreen.classList.add("show");

        },30);

    },900);

});
const loveHearts = document.querySelector(".love-hearts");

for(let i = 0; i < 35; i++){

    const heart = document.createElement("div");

    heart.className = "love-heart";

    const hearts = ["❤","♥","♡"];

    heart.innerHTML =
        hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left =
        Math.random()*100 + "%";

    heart.style.fontSize =
        (14 + Math.random()*28) + "px";

    heart.style.animationDuration =
        (12 + Math.random()*12) + "s";

    heart.style.animationDelay =
        Math.random()*10 + "s";

    loveHearts.appendChild(heart);

}
const sparkleArea = document.querySelector(".love-sparkles");

for(let i=0;i<250;i++){

    const sparkle = document.createElement("div");

    sparkle.className="love-sparkle";

    sparkle.style.left=Math.random()*100+"%";

    sparkle.style.top=Math.random()*100+"%";

    const size=Math.random()*4+1;

    sparkle.style.width=size+"px";
    sparkle.style.height=size+"px";

    sparkle.style.animationDuration=

        (4+Math.random()*6)+"s,"+

        (2+Math.random()*3)+"s";

    sparkle.style.animationDelay=

        Math.random()*5+"s";

    sparkleArea.appendChild(sparkle);

}