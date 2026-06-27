const bgMusic = document.getElementById("bgMusic");

function playMusic(file){

    bgMusic.pause();

    bgMusic.src = "assets/music/" + file;

    bgMusic.currentTime = 0;

    bgMusic.volume = 0.5;

    bgMusic.play().catch(err => {
        console.log("Music blocked:", err);
    });

}
const fireworks = document.getElementById("fireworks");
const screenFade = document.getElementById("screenFade");
const memoryScene = document.getElementById("memoryScene");
const memoryText = document.getElementById("memoryText");
const memoryBtn = document.getElementById("memoryBtn");
const memoryTitle = document.getElementById("memoryTitle");const letterScene = document.getElementById("letterScene");
const letterText = document.getElementById("letterText");
const galleryBtn = document.getElementById("galleryBtn");
const giftButton = document.getElementById("giftButton");

const introScene = document.getElementById("introScene");
const loadingScene = document.getElementById("loadingScene");
const choiceScene = document.getElementById("choiceScene");
const normalScene = document.getElementById("normalScene");
const specialScene = document.getElementById("specialScene");
const cakeScene = document.getElementById("cakeScene");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const normalBtn = document.getElementById("normalWishBtn");
const specialBtn = document.getElementById("specialWishBtn");
const goSpecialBtn = document.getElementById("goSpecialBtn");
const nextToCake = document.getElementById("nextToCake");

giftButton.onclick = () => {
    playMusic("chalo.mp3");

    introScene.classList.remove("active");
    introScene.classList.add("hidden");

    loadingScene.classList.remove("hidden");
    loadingScene.classList.add("active");

    let progress = 0;

    const loader = setInterval(() => {

        progress++;

        progressBar.style.width = progress + "%";
        progressText.innerHTML = progress + "%";

        if(progress >= 100){

            clearInterval(loader);

            loadingScene.classList.remove("active");
            loadingScene.classList.add("hidden");

            choiceScene.classList.remove("hidden");
            choiceScene.classList.add("active");

        }

    },35);

};

normalBtn.onclick = () => {
    playMusic("cat-laugh-meme-1.mp3");

    choiceScene.classList.remove("active");
    choiceScene.classList.add("hidden");

    normalScene.classList.remove("hidden");
    normalScene.classList.add("active");

};

specialBtn.onclick = () => {
    playMusic("party-horn-soundeffectsfactory.mp3");

    choiceScene.classList.remove("active");
    choiceScene.classList.add("hidden");

    specialScene.classList.remove("hidden");
    specialScene.classList.add("active");

};

goSpecialBtn.onclick = () => {
    playMusic("party-horn-soundeffectsfactory.mp3");


    normalScene.classList.remove("active");
    normalScene.classList.add("hidden");

    specialScene.classList.remove("hidden");
    specialScene.classList.add("active");

};

nextToCake.onclick = () => {
    playMusic("indian-song.mp3");

    specialScene.classList.remove("active");
    specialScene.classList.add("hidden");

    cakeScene.classList.remove("hidden");
    cakeScene.classList.add("active");

};
const blowBtn = document.getElementById("blowBtn");
const cutCakeBtn = document.getElementById("cutCakeBtn");
const cake = document.getElementById("cake");

blowBtn.onclick = () => {

    cake.innerHTML = "🎂✨";

    blowBtn.style.display = "none";

    cutCakeBtn.style.display = "block";

}

cutCakeBtn.onclick = () => {
    playMusic("kids-saying-yay-sound-effect_3.mp3");

    // Pehle cake cut hoga
    cake.innerHTML = "🍰";
    cutCakeBtn.innerHTML = "Cake Cut Successfully 🎉";
    cutCakeBtn.disabled = true;

    // 2 second baad letter open hoga
    setTimeout(() => {
        playMusic("Phoolo Ka Taaro Ka_ By Lata - Hare Rama Hare Krishna (1971) [RakshaBandhan Special] With Lyrics HD - Copy-[AudioTrimmer.com].mp3");


        cakeScene.classList.remove("active");
        cakeScene.classList.add("hidden");

        letterScene.classList.remove("hidden");
        letterScene.classList.add("active");

        const message = `Happy Birthday Meri Pagl Didi ❤️
💌 Happy Birthday, Didi. ❤️

Kabhi kabhi sochta hoon ki internet par kitne log milte hain aur chale bhi jaate hain. Lekin kuch log aise hote hain jo bas ek random conversation se dheere dheere apni jagah bana lete hain. Mere liye tum unhi logon me se ho.

Sach kahun to hum kabhi real life me mile nahi, na hi saath ghoome, na birthdays celebrate kiye, aur na hi waise memories hain jo log photos me capture karte hain. Lekin phir bhi pata nahi kyun, tumhari presence hamesha genuine lagi. Shayad rishton ki value sirf distance ya milne se nahi, balki understanding aur respect se banti hai.

Main shayad har baar ye express nahi karta, lekin tumhari happiness mere liye genuinely matter karti hai. Isliye aaj ke din bas itni si dua hai ki tumhari life me hamesha sukoon rahe, tum jis cheez ke liye mehnat karo wo tumhe zaroor mile, aur tum kabhi khud par doubt na karo. Jo bhi challenges aaye, unse bhi tum aur strong bankar niklo.

Aur haan... apna khayal rakhna. Kabhi kabhi dusron ki itni fikr karte karte insaan khud ko ignore kar deta hai. Isliye khush rehna, healthy rehna aur apni smile kabhi mat khona. Kuch logon ke liye wo smile unki soch se bhi zyada important hoti hai.

Ye website shayad ek chhota sa gift hai, aur ho sakta hai isme bahut perfection na ho. Lekin iske har page, har animation aur har line me sirf ek intention hai — tumhare birthday ko thoda sa aur special banana.

Thank you, Didi... sirf isliye nahi ki tum meri online sister ho, balki isliye ki tum hamesha ek achhi insaan rahi ho. Aaj ke time me genuine log bahut kam milte hain, aur mujhe khushi hai ki meri life me tum jaisi ek didi hai.

Bas ek baat hamesha yaad rakhna...

Distance sirf maps me hota hai, rishton me nahi. ❤️

Once again,

Happy Birthday, Didi. 🎂✨

May this year bring you peace, happiness, countless reasons to smile, and everything your heart truly wishes for.

Take care of yourself... always. 🤍

— Your Little Brother ❤️
Bas itna bolna tha...

Tu hamesha khush reh...
Aur chocolate abhi bhi pending hai. 🍫😂`;

        letterText.innerHTML = "";

        let i = 0;

        const typing = setInterval(() => {
            letterText.innerHTML += message.charAt(i);
            i++;

            if (i >= message.length) {
                clearInterval(typing);
            }
        }, 35);

    }, 2000);

};
playMusic("acha-ji-aisa-hai-kya.mp3");
const report = `

Initializing Scan...

██████████████ 100%

Target Found ✅

━━━━━━━━━━━━━━━━━━━━

Name:
Didi G ❤️

Status:
Pagal Ladki 🤪

Known Bugs:

✔ Soti Rehti 😴
✔ Bhulakad 🧠
✔ Nikamiii 😂
✔ Reply Delay 📱
✔ Drama Queen 🎭
✔ Gussa Turbo Mode 😤
✔ Shopping Unlimited 🛍️

━━━━━━━━━━━━━━━━━━━━

Repairing...

██████████

Repair Failed ❌

Reason:

Factory Settings 😂❤️

━━━━━━━━━━━━━━━━━━━━

Developer Note:

Update impossible.

Is model ka koi replacement
market me available nahi hai. 😂❤️

Happy Birthday Bhondu Behen 🎂
`;

let typed = 0;
let reportFinished = false;

memoryBtn.onclick = startMemoryReport;

function startMemoryReport(){

    if(reportFinished){
        showFinale();
        return;
    }

    typed = 0;
    memoryText.innerHTML = "";
    memoryBtn.style.display = "none";

    const typing = setInterval(() => {

        memoryText.innerHTML += report.charAt(typed);
        typed++;

        if(typed >= report.length){

            clearInterval(typing);

            reportFinished = true;

            memoryBtn.style.display = "block";
            memoryBtn.innerHTML = "Celebrate 🎉";

        }

    },20);

}
function showFinale(){
    playMusic("Tenu Sang Rakhna _320(Ghantanew.com)-[AudioTrimmer.com].mp3");

    memoryBtn.style.display = "none";

    // Black Fade
    screenFade.classList.add("show");

    setTimeout(()=>{

        screenFade.classList.remove("show");

        memoryTitle.innerHTML="🎉 HAPPY BIRTHDAY 🎉";

        memoryText.innerHTML=`
❤️ Happy Birthday Meri Bhondu Behen ❤️

Factory Settings Change Nahi Ho Sakti 😂
Bhai is always with you dont be very fikar karaing
 😎📈 ab to mje krne ka time hai ladlee bhai
  karayega mje full jn future koi dikkt koi kuch
nobat hi ni ani to tension hi kaike 😋💥 
baki kya hi bolu ab mai itna nhi hai ab mere bas 
bolne ke liye kuch 😭 abhi kuch kr ni skta
 na bday pr tere to fir yehi socha ki kuch 
 kr hi de aise kuch ni krstkta to 😔🥀
  baki maar mojj 😋📈

Bas hamesha khush reh...
Aur itna mat soya kar. 😴

Made with ❤️
by your bhauu.
`;

        const fire=setInterval(blastFirework,600);

        setTimeout(()=>{
            clearInterval(fire);
        },6000);

    },2000);

}
galleryBtn.onclick = () => {

    letterScene.classList.remove("active");
    letterScene.classList.add("hidden");

    memoryScene.classList.remove("hidden");
    memoryScene.classList.add("active");
};
function blastFirework() {

    if (!fireworks) return;

    for (let i = 0; i < 40; i++) {

        const spark = document.createElement("div");

        spark.className = "firework";

        spark.style.left = Math.random() * window.innerWidth + "px";
        spark.style.top = Math.random() * window.innerHeight + "px";

        spark.style.setProperty("--x", (Math.random() * 250 - 125) + "px");
        spark.style.setProperty("--y", (Math.random() * 250 - 125) + "px");

        fireworks.appendChild(spark);

        setTimeout(() => spark.remove(), 900);
    }
}