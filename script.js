const text =
"Ты самый дорогой человек в моей жизни ❤️";

let i = 0;

function typing() {

if (i < text.length) {

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,80);

}

}

typing();

const start = new Date("2026-02-12T00:00:00");

function timer(){

const now = new Date();

const diff = now-start;

const days=Math.floor(diff/(1000*60*60*24));

const hours=Math.floor(diff/(1000*60*60)%24);

const minutes=Math.floor(diff/(1000*60)%60);

document.getElementById("time").innerHTML=
`${days} дней ${hours} часов ${minutes} минут`;

}

setInterval(timer,1000);

timer();

const music = document.getElementById("music");

document.getElementById("btn").onclick = () => {

    music.volume = 0.15; // 15% громкости

    music.play().catch(err => console.log(err));

    document.getElementById("loveMessage").style.display = "block";
}

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*40)+"px";

heart.style.animationDuration=(4+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),8000);

}

setInterval(createHeart,250);