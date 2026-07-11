/*======================================================
                    CONFIG
======================================================*/

const CONFIG = {

    transition:700,

    typingSpeed:35,

    quoteDelay:3000,

    musicVolume:0.35

};


/*======================================================
                    ELEMENTS
======================================================*/

const pages = document.querySelectorAll(".page");

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const drawScene = document.getElementById("drawScene");
const timeline = document.getElementById("timeline");
const chatScene = document.getElementById("chatScene");
const letterScene = document.getElementById("letterScene");
const poemScene = document.getElementById("poemScene");
const quotesScene = document.getElementById("quotesScene");
const finalScene = document.getElementById("finalScene");

const introText = document.getElementById("introText");

const startBtn = document.getElementById("startBtn");

const quizQuestion = document.getElementById("quizQuestion");

const answers = document.querySelectorAll(".answer");

const music = document.getElementById("music");

const typing = document.getElementById("typing");

const click = document.getElementById("click");

const success = document.getElementById("success");


/*======================================================
                    APP DATA
======================================================*/

const app = {

    currentPage:0,

    score:0,

    musicStarted:false

};


/*======================================================
                    INTRO TEXT
======================================================*/

introText.textContent =
"Avant de continuer... j'ai préparé quelque chose de très spécial pour toi ❤️";


/*======================================================
                    QUIZ DATA
======================================================*/

const quizData = [

{

question:"Quelle est la date où notre histoire a commencé ?",

answers:[

"10 Juillet",

"14 Février",

"1 Janvier",

"25 Décembre"

],

correct:0

}

];


/*======================================================
                    PAGE MANAGER
======================================================*/

function showPage(index){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    pages[index].classList.add("active");

    app.currentPage=index;

}


/*======================================================
                    MUSIC
======================================================*/

function startMusic(){

    if(app.musicStarted) return;

    music.volume = 0.35;

    music.play();

    app.musicStarted = true;

}


/*======================================================
                    QUIZ
======================================================*/

function loadQuestion(){

    const current=quizData[0];

    quizQuestion.textContent=current.question;

    answers.forEach((button,index)=>{

        button.textContent=current.answers[index];

        button.onclick=()=>checkAnswer(index);

    });

}


/*======================================================
                CHECK ANSWER
======================================================*/

function checkAnswer(index){

    click.play();

    if(index===quizData[0].correct){

        success.play();

        showPage(2);

    }

    else{

        answers[index].animate(

        [

            {transform:"translateX(-10px)"},

            {transform:"translateX(10px)"},

            {transform:"translateX(-10px)"},

            {transform:"translateX(0)"}

        ],

        {

            duration:350

        });

    }

}


/*======================================================
                    EVENTS
======================================================*/

startBtn.addEventListener("click",()=>{

    startMusic();

    loadQuestion();

    showPage(1);

});


/*======================================================
                    INIT
======================================================*/

showPage(0);
/*======================================================
                    DRAW HEART
======================================================*/

const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

let drawing = false;
let points = [];

ctx.lineWidth = 5;
ctx.lineCap = "round";
ctx.strokeStyle = "#ff4d8d";

canvas.addEventListener("mousedown", startDraw);
canvas.addEventListener("mousemove", draw);
canvas.addEventListener("mouseup", stopDraw);
canvas.addEventListener("mouseleave", stopDraw);

canvas.addEventListener("touchstart", startTouch);
canvas.addEventListener("touchmove", moveTouch);
canvas.addEventListener("touchend", stopDraw);


/*======================================================
                DRAW FUNCTIONS
======================================================*/

function startDraw(e){

    drawing = true;

    points = [];

    ctx.beginPath();

    draw(e);

}

function draw(e){

    if(!drawing) return;

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    points.push({x,y});

    ctx.lineTo(x,y);

    ctx.stroke();

}

function stopDraw(){

    if(!drawing) return;

    drawing = false;

    checkHeart();

}


/*======================================================
                TOUCH SUPPORT
======================================================*/

function startTouch(e){

    e.preventDefault();

    const touch = e.touches[0];

    startDraw({

        clientX:touch.clientX,

        clientY:touch.clientY

    });

}

function moveTouch(e){

    e.preventDefault();

    const touch = e.touches[0];

    draw({

        clientX:touch.clientX,

        clientY:touch.clientY

    });

}


/*======================================================
                HEART DETECTION
======================================================*/

function checkHeart(){

    if(points.length < 80){

        alert("Dessine un cœur un peu plus grand ❤️");

        clearCanvas();

        return;

    }

    success.play();

    setTimeout(()=>{

        showTimeline();

    },800);

}


/*======================================================
                    CLEAR
======================================================*/

function clearCanvas(){

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    points=[];

}


/*======================================================
                    TIMELINE
======================================================*/

const timelineDate = document.getElementById("timelineDate");
const timelineText = document.getElementById("timelineText");

const memories=[

{

date:"10 Juillet ❤️",

text:"Le jour où nos chemins se sont croisés... le début de notre plus belle histoire."

},

{

date:"Notre premier message 💌",

text:"Quelques mots seulement... mais ils ont changé ma vie."

},

{

date:"Aujourd'hui ❤️",

text:"Chaque jour passé avec toi est un cadeau que je chéris."

}

];

let memoryIndex=0;


/*======================================================
                SHOW TIMELINE
======================================================*/

function showTimeline(){

    showPage(3);

    memoryIndex=0;

    nextMemory();

}


/*======================================================
                NEXT MEMORY
======================================================*/

function nextMemory(){

    if(memoryIndex>=memories.length){

        setTimeout(()=>{

            showChat();

        },1000);

        return;

    }

    timelineDate.textContent=

    memories[memoryIndex].date;

    timelineText.textContent=

    memories[memoryIndex].text;

    memoryIndex++;

    setTimeout(nextMemory,3500);

}


/*======================================================
                CHAT TRANSITION
======================================================*/

function showChat(){

    showPage(4);

}
/*======================================================
                    CHAT
======================================================*/

const chatMessages = document.getElementById("chatMessages");

const messages = [

{
    side:"left",
    text:"عيد مبارك"
},

{
    side:"right",
    text:"lay bark fik 3liina o 3lik mercii "
},

{
    side:"right",
    text:"kidwzty les ratt "
},


{
    side:"left",
    text:"Dowzt hir chimie o saraha hir bach ndowzo"
},

{
    side:"left",
    text:"Sinon félicitations pour toi !"
},
{
    side:"right",
    text:"ana chimie marj3ch tzglt mno"
},


];

let messageIndex = 0;


/*======================================================
                SHOW CHAT
======================================================*/

function showChat(){

    showPage(4);

    chatMessages.innerHTML = "";

    messageIndex = 0;

    addMessage();

}


/*======================================================
                ADD MESSAGE
======================================================*/

function addMessage(){

    if(messageIndex >= messages.length){

        setTimeout(showLetter,1200);

        return;

    }

    const data = messages[messageIndex];

    const bubble = document.createElement("div");

    bubble.className = "message " + data.side;

    bubble.textContent = data.text;

    chatMessages.appendChild(bubble);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    messageIndex++;

    setTimeout(addMessage,1500);

}


/*======================================================
                    LETTER
======================================================*/

const letterText = document.getElementById("letterText");

const letter = `

**À toi, mon amour... ❤️**

3omri, rou7i, Kenza...

Kanbghik bzzaf... w kanhma9 3lik. ❤️

Nti kbida dyali, nti rou7 dyali, nti lmalja2 dyali. Mli kanfkr fik, kan7ss b wa7d l7aja ma kay9dr 7ta wa7d ywssafha.

Kola nhar kanzid kanbghik kter mn lyoum li 9blou. Kola nhar mli kan7ell 3iniya, awel 7aja katji f bali hiya nti. Sba7i ma kaybdach 7ta kan9ollik : **"Sba7 lkhir a 7yati."**

Kanb9a kanfkr : wach dodo mazal na3sa? Wach bnti sghira dyali mziana? Wach ghzala dyali katd7ak? ❤️

Kan3ref belli jra7tek... w kan3ref belli bkitek. W hadchi kaywje3ni ana ta houwa.

Walakin wa3d menni...
Ma ghadich nkhellik wa7dek m3a had ljar7. Ghadi nb9a n3aljou m3ak, hit ila ana sbab ljar7, bghit nkoun ta ana sbab chifa2o.

Ghadi nb9a ngoul lik lhadra li tsta79iha. Ghadi nb9a nwerrik b l'af3al 9bel lklam, belli kanbghik mn kol 9elbi.

Kayn wa7d notification ma ghadi nnsaha 7ta lakhir dyal 3omri...

**"Kenza Cherradi a envoyé un message."**

Had notification ma kanetch ghir message...

Kanet lbedaya dyal a7lami.

Kanet nhar lli ta7a9eq fih wa7d l7olm ma kontch kan9der ntkhayelou.

Nhar lli lbnita lli kant kat3jebni, siftat lia message... ❤️

Mazal kanfker dak nhar b tafasilou.

Kifach bdit m3ak lhadra...

Kifach kanhdro b sa3at bla ma kan7ssou b lwe9t...

Kifach bdit kan3ref fik kter...

Kifach nta9lna mn ghir ma3rifa... l wa7d l3ala9a zwinna.

W mazal kanfker awel audio sma3t lik...

Sotek sghir... hadi... cute bzzaf.

Kant kol kalma katzidni ta2akod belli nti wa7da mkhtalfa.

Mn dak nhar... w nti katwli aham wa7da f 7yati.

Kenza...

Nti kol ma 3ndi.

Nti awel bent fte7t liha 9elbi kamel.

Nti awel wa7da 7kit liha 3la macha3iri bla khof.

Nti awel wa7da rsmt m3aha musta9bali.

Nti awel wa7da tkhaylt rassi nkml m3aha 7yati.

Nti lbent lwa7ida lli bghitha b had l9owa.

Nti lbent lwa7ida lli hma9t 3liha.

W ila kan 3ndi wa7d ttalab mn Allah...

Howa ykhellik liya, w y7fedk, w ykhlina dima m3a b3dyatna.

Sm7iliya 3la ay wa9t jra7tek fih.

Sm7iliya ila 9ssert m3ak.

W choukran...

Choukran hit dkhleti l7yati.

Choukran hit 3lmteni chno howa l7ob.

Choukran hit khaliti kol nhar 3ndi sabab bach nbtsem.

W bghitk t3rfi wa7d l7aja...

Lyoum...

Ghdda...

Ba3d ghdda...

W f kol nhar ghadi yji...

Ghadi nb9a nkhtrk nti.

Mra mn ba3d mra.

Bla ma nfker.

Hit nti hiya a7san 9arar khditou f 7yati.

**Kanbghik bzzaf, a 3omri. ❤️**

**I love you... forever. 🤍**


`;

let letterIndex = 0;


/*======================================================
                SHOW LETTER
======================================================*/

function showLetter(){

    showPage(5);

    letterText.innerHTML = "";

    letterIndex = 0;

    typeLetter();

}


/*======================================================
                TYPE LETTER
======================================================*/

function typeLetter(){

    if(letterIndex >= letter.length){

        setTimeout(showPoems,1500);

        return;

    }

    letterText.innerHTML += letter.charAt(letterIndex);

    letterIndex++;

    setTimeout(typeLetter,CONFIG.typingSpeed);

}


/*======================================================
                    POEMS
======================================================*/

const poemRight = document.getElementById("poemRight");
const poemCenter = document.getElementById("poemCenter");
const poemLeft = document.getElementById("poemLeft");

const poems = [

`كل امرأة أحببتها
كانت تبحث عن وطن
وأنا كنت أبحث
عن عينيك
لأعرف
أن الوطن
يمكن أن يكون
ابتسامة
أو قلباً
يسكن القلب.`,

`حين أحببتك
اكتشفت
أن الحب
ليس كلمة
ولا قصيدة
ولا رسالة

الحب
هو أن تصبح
أنتِ
كل الحياة.`,

`لو خيروني
بين الدنيا
وبين عينيك

لاخترت
أن أضيع
داخل عينيك

لأنهما
أجمل
مكان
عرفه قلبي.`

];


/*======================================================
                SHOW POEMS
======================================================*/

function showPoems(){

    showPage(6);

    typePoem(poemRight,poems[0],0);

    setTimeout(()=>{

        typePoem(poemCenter,poems[1],0);

    },4000);

    setTimeout(()=>{

        typePoem(poemLeft,poems[2],0);

    },8000);

    setTimeout(showQuotes,16000);

}


/*======================================================
                TYPE POEM
======================================================*/

function typePoem(element,text,index){

    if(index >= text.length) return;

    element.innerHTML += text.charAt(index);

    setTimeout(()=>{

        typePoem(

            element,

            text,

            index+1

        );

    },28);

}
/*======================================================
                    LOVE QUOTES
======================================================*/

const quote = document.getElementById("quote");

const quotes = [

"أنتِ أجمل صدفة كتبها الله في حياتي ❤️",

"كل يوم أحبك أكثر من اليوم الذي قبله.",

"وجودك يجعل العالم أكثر جمالاً.",

"لو عاد الزمن ألف مرة... لاخترتك ألف مرة.",

"أنتِ بداية كل أحلامي... ونهاية كل أمنياتي.",

"قلبي اختارك... ولن يختار غيرك.",

"كل نبضة في قلبي تنطق باسمك.",

"معك فقط أشعر أن الحياة تستحق أن تعاش.",

"أنتِ الوطن... وأنتِ السلام... وأنتِ الحب.",

"وسأبقى أحبك... حتى آخر نبضة من قلبي."

];

let quoteIndex = 0;


/*======================================================
                SHOW QUOTES
======================================================*/

function showQuotes(){

    showPage(7);

    quoteIndex = 0;

    nextQuote();

}


/*======================================================
                NEXT QUOTE
======================================================*/

function nextQuote(){

    if(quoteIndex >= quotes.length){

        setTimeout(showFinal,1500);

        return;

    }

    quote.style.opacity = 0;

    setTimeout(()=>{

        quote.textContent = quotes[quoteIndex];

        quote.style.opacity = 1;

        quoteIndex++;

    },500);

    setTimeout(nextQuote,CONFIG.quoteDelay);

}


/*======================================================
                    FINAL
======================================================*/

const finalText = document.getElementById("finalText");

const restart = document.getElementById("restart");

const finalMessage = `

10 Juillet...

Le jour où tout a commencé.

Merci d'être entrée dans ma vie.

Merci pour tous les sourires.

Merci pour tous les souvenirs.

Merci d'être simplement toi.

Je promets de continuer à écrire cette histoire avec toi.

Je t'aime infiniment.

❤️

`;


/*======================================================
                SHOW FINAL
======================================================*/

function showFinal(){

    showPage(8);

    typeFinal();

}


/*======================================================
                TYPE FINAL
======================================================*/

let finalIndex = 0;

function typeFinal(){

    if(finalIndex >= finalMessage.length)

        return;

    finalText.innerHTML += finalMessage.charAt(finalIndex);

    finalIndex++;

    setTimeout(typeFinal,40);

}


/*======================================================
                    RESTART
======================================================*/

restart.addEventListener("click",restartStory);


function restartStory(){

    finalText.innerHTML="";

    finalIndex=0;

    letterText.innerHTML="";

    poemRight.innerHTML="";

    poemCenter.innerHTML="";

    poemLeft.innerHTML="";

    quote.textContent="";

    chatMessages.innerHTML="";

    clearCanvas();

    showPage(0);

}


/*======================================================
                MUSIC CONTROL
======================================================*/

music.volume = CONFIG.musicVolume;

document.addEventListener("visibilitychange",()=>{

    if(document.hidden){

        music.pause();

    }

    else{

        if(app.musicStarted){

            music.play();

        }

    }

});


/*======================================================
                    END PART 4
======================================================*/
/*======================================================
                HEARTS EFFECT
======================================================*/

const heartsContainer = document.getElementById("hearts");
const flowersContainer = document.getElementById("flowers");
const starsContainer = document.getElementById("stars");
const particlesContainer = document.getElementById("particles");
const sparklesContainer = document.getElementById("sparkles");


/*======================================================
                FLOATING HEARTS
======================================================*/

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (15 + Math.random()*30) + "px";

    heart.style.animationDuration = (5 + Math.random()*6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },11000);

}


/*======================================================
                FLOWERS
======================================================*/

const flowers = [

"🌸",
"🌹",
"🌺",
"🌷",
"💮"

];

function createFlower(){

    const flower = document.createElement("div");

    flower.className = "flower";

    flower.innerHTML =

    flowers[Math.floor(Math.random()*flowers.length)];

    flower.style.left = Math.random()*100 + "%";

    flower.style.fontSize =

    (18 + Math.random()*20) + "px";

    flower.style.animationDuration =

    (6 + Math.random()*5) + "s";

    flowersContainer.appendChild(flower);

    setTimeout(()=>{

        flower.remove();

    },12000);

}


/*======================================================
                PARTICLES
======================================================*/

function createParticle(){

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left =

    Math.random()*100 + "%";

    particle.style.top =

    Math.random()*100 + "%";

    particle.style.animationDuration =

    (2 + Math.random()*3) + "s";

    particlesContainer.appendChild(particle);

    setTimeout(()=>{

        particle.remove();

    },5000);

}


/*======================================================
                SPARKLES
======================================================*/

function createSparkle(){

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left =

    Math.random()*100 + "%";

    sparkle.style.top =

    Math.random()*100 + "%";

    sparklesContainer.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },1800);

}


/*======================================================
                STARS
======================================================*/

function createStar(){

    const star = document.createElement("div");

    star.style.position = "absolute";

    star.style.width = "2px";

    star.style.height = "2px";

    star.style.borderRadius = "50%";

    star.style.background = "#ffffff";

    star.style.opacity = Math.random();

    star.style.left = Math.random()*100 + "%";

    star.style.top = Math.random()*100 + "%";

    star.style.boxShadow =

    "0 0 8px white";

    starsContainer.appendChild(star);

}


/*======================================================
                CREATE STARS
======================================================*/

for(let i=0;i<180;i++){

    createStar();

}


/*======================================================
                EFFECTS LOOP
======================================================*/

setInterval(createHeart,700);

setInterval(createFlower,1700);

setInterval(createParticle,250);

setInterval(createSparkle,500);


/*======================================================
                SMALL EFFECTS
======================================================*/

document.addEventListener("click",(e)=>{

    for(let i=0;i<10;i++){

        const p=document.createElement("div");

        p.className="particle";

        p.style.left=e.clientX+"px";

        p.style.top=e.clientY+"px";

        particlesContainer.appendChild(p);

        setTimeout(()=>{

            p.remove();

        },2500);

    }

});


/*======================================================
                KEYBOARD SHORTCUT
======================================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="h"){

        for(let i=0;i<20;i++){

            createHeart();

        }

    }

});


/*======================================================
                    INIT
======================================================*/

window.addEventListener("load",()=>{

    showPage(0);

});


console.log("❤️ Love Story Loaded Successfully ❤️");
