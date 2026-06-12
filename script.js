const catImage = document.getElementById("catImage");
const petBtn = document.getElementById("petBtn");
const teaseBtn = document.getElementById("teaseBtn");
const statusText = document.getElementById("statusText");
const keyboardSmash = document.getElementById("keyboardSmash");

const fakeClose = document.getElementById("fakeClose");
const stayBtn = document.getElementById("stayBtn");
const leaveBtn = document.getElementById("leaveBtn");

const meowSound = document.getElementById("meowSound");
const alarmSound = document.getElementById("alarmSound");
const purrSound = document.getElementById("purrSound");

const affectionNumber = document.getElementById("affectionNumber");
const affectionFill = document.getElementById("affectionFill");
const giftBox = document.getElementById("giftBox");

let careTimer;
let warningTimer;
let affection = 0;

const images = {
idle: "assets/catidle.png",
pet: "assets/catpet.png",
tease: "assets/cattease.png",
angry: "assets/catangry.png",
typing: "assets/cattyping.png",
vomit: "assets/catvomit.png",
block: "assets/catblock.png",
close: "assets/catclose.png"
};

function playSound(sound) {
sound.currentTime = 0;
sound.play().catch(() => {});
}

function updateAffectionBar() {
affectionNumber.textContent = affection;
affectionFill.style.width = (affection / 20) * 100 + "%";

if (affection >= 20) {
showSpecialGift();
}
}

function showSpecialGift() {
clearTimeout(careTimer);
clearTimeout(warningTimer);

statusText.textContent = "The cat wants to give you a special gift.";
giftBox.classList.remove("hidden");
}

function resetCat() {
clearTimeout(careTimer);
clearTimeout(warningTimer);

keyboardSmash.textContent = "";
fakeClose.classList.add("hidden");

document.querySelectorAll(".vomit, .block-screen").forEach(el => el.remove());

catImage.src = images.idle;
catImage.classList.remove("shake");
statusText.textContent = "The cat is watching you.";

catImage.style.width = "330px";
catImage.style.position = "";
catImage.style.left = "";
catImage.style.top = "";
catImage.style.transform = "";
catImage.style.zIndex = "";

if (affection < 20) {
startCareLoop();
}
}

function startCareLoop() {
careTimer = setTimeout(() => {
catWantsAttention();
}, 10000);
}

function catWantsAttention() {
playSound(meowSound);
catImage.src = images.angry;
catImage.classList.add("shake");
statusText.textContent = "The cat wants attention. Pet it now.";

warningTimer = setTimeout(() => {
triggerRandomChaos();
}, 5000);
}

function petCat() {
clearTimeout(careTimer);
clearTimeout(warningTimer);

affection += 1;
if (affection > 20) affection = 20;
updateAffectionBar();

playSound(purrSound);
catImage.src = images.pet;
catImage.classList.remove("shake");
statusText.textContent = "The cat accepts your affection.";

keyboardSmash.textContent = "";
document.querySelectorAll(".vomit, .block-screen").forEach(el => el.remove());
fakeClose.classList.add("hidden");

if (affection < 20) {
setTimeout(resetCat, 2500);
}
}

function teaseCat() {
clearTimeout(careTimer);
clearTimeout(warningTimer);

playSound(meowSound);
catImage.src = images.tease;
statusText.textContent = "You made a terrible decision.";

setTimeout(triggerRandomChaos, 800);
}

function triggerRandomChaos() {
playSound(alarmSound);

const chaosActions = [
keyboardAttack,
blockScreen,
vomitAttack,
fakeCloseTab,
catJumpScare
];

const randomAction = chaosActions[Math.floor(Math.random() * chaosActions.length)];
randomAction();

setTimeout(resetCat, 5000);
}

function keyboardAttack() {
catImage.src = images.typing;
catImage.classList.add("shake");
statusText.textContent = "The cat is typing for you.";


keyboardSmash.innerHTML = `
WKMFCLMDALNDCIEMYOU BELONG TO THE CAT FDJNV3EJ2G <br>
REIDJGDOMCW;MVKFVMEOW MEOW,CMDOPJEF MEOW KDVNLDFNV<br>
STOP WORKINGJDNFCOWSNF427E%r^&$REMFPAORJGIRJGIJ <br>
%^#njhHDUHCI%$237NO WORK ONLY CAT JBNFT^$#OWQP3<br>
ASDKJAHSDKJAHSDKJAMKWASDLNDEMGFPJSIJGTRSTHGZJDF<br>
PET ME NOWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWW <br>
`;
}



function blockScreen() {
catImage.src = images.block;
statusText.textContent = "The cat has blocked your workflow.";

const block = document.createElement("div");
block.className = "block-screen";
document.body.appendChild(block);

catImage.style.zIndex = "30";
catImage.style.width = "9000px";
catImage.style.height = "9000px";
catImage.style.position = "centre";
}

function vomitAttack() {
catImage.src = images.vomit;
catImage.classList.add("shake");
statusText.textContent = "The cat is emotionally vomiting.";
}

function fakeCloseTab() {
catImage.src = images.close;
statusText.textContent = "The cat is trying to close the tab.";
fakeClose.classList.remove("hidden");
}

function catJumpScare() {
catImage.src = images.angry;
statusText.textContent = "The cat has entered fullscreen emotional mode.";
catImage.classList.remove("shake");

catImage.style.width = "900px";
catImage.style.position = "centre";
catImage.style.left = "50%";
catImage.style.top = "50%";
catImage.style.transform = "translate(-50%, -50%)";
catImage.style.zIndex = "80";

setTimeout(() => {
catImage.style.width = "330px";
catImage.style.position = "";
catImage.style.left = "";
catImage.style.top = "";
catImage.style.transform = "";
catImage.style.zIndex = "";
}, 4500);
}

stayBtn.addEventListener("click", () => {
fakeClose.classList.add("hidden");
statusText.textContent = "You stayed. The cat is satisfied for now.";
});

leaveBtn.addEventListener("click", () => {
fakeClose.classList.add("hidden");
statusText.textContent = "You cannot leave. The cat owns this tab.";
keyboardAttack();
});

petBtn.addEventListener("click", petCat);
teaseBtn.addEventListener("click", teaseCat);

resetCat();