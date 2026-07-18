// ===== DOM ELEMENTS =====
const startBtn = document.querySelector("#registration-submit");
const playerNameInput = document.querySelector("#player-name-input");
const playerGreeting = document.querySelector("#player-greeting");
const settingsBtn = document.querySelectorAll(".settings-btn");
const settingsNameInput = document.querySelector("#settings-name-input");
const settingsSaveBtn = document.querySelector("#settings-save-btn");
const characterName = document.getElementById("character-name");
const characterBtn = document.querySelectorAll(".character-btn");
const backToMainBtn = document.querySelectorAll(".back-to-main-btn");
const startBattleBtn = document.querySelectorAll(".start-battle-btn");
const changeAvatarBtn = document.getElementById("change-avatar-btn");
const characterImages = document.getElementById("character-images");
const characterAvatar = document.getElementById("character-avatar");
const characterAvatarImg = document.querySelectorAll(".character-avatar-img");
const changeNewAvatarBtn = document.querySelectorAll(".change-new-avatar-btn");
const wins = document.getElementById("wins");
const losses = document.getElementById("losses");
// const changeOpponentBtn = document.getElementById("change-opponent-btn");
// const opponentImages = document.getElementById("opponent-images");
const battleCharacterAvatar = document.getElementById("battle-character-avatar");
// const opponentAvatarImg = document.querySelectorAll(".opponent-avatar-img");
const opponentAvatar = document.getElementById("opponent-avatar");
const battlePlayerName = document.getElementById("battle-player-name");
const battleOpponentName = document.getElementById("battle-opponent-name");

const playerHP = document.getElementById("player-health-bar");
const opponentHP = document.getElementById("opponent-health-bar");
const playerHealthScore = document.getElementById("player-health-score");
const opponentHealthScore = document.getElementById("opponent-health-score");
const attackBtn = document.getElementById("attack-btn");
const attackZone = document.querySelectorAll("attack-zone");


const characterAvatars = [
  "image/star-wars-1.png",
  "image/star-wars-2.png",
  "image/star-wars-5.png",
  "image/star-wars-6.png",
  "image/star-wars-7.png",
  "image/star-wars-8.png",
];

// const opponents = [
//   "image/3.jpg",
//   "image/6.webp",
//   "image/star_wars_4.jpg"
// ];

const opponents = [
  {
    name: "1",
    img: "image/3.jpg",
    attack: ["Head", "Body", "Legs"],
    defense: ["Neck", "Belly"],
  },
  {
    name: "2",
    img: "image/6.webp",
    attack: ["Neck", "Body", "Belly"],
    defense: ["Head", "Legs"],
  },
  {
    name: "3",
    img: "image/star_wars_4.jpg",
    attack: ["Neck", "Body", "Legs"],
    defense: ["Head", "Belly"],
  },
];



const zones = ["Head", "Neck", "Body", "Belly", "Legs"];

// ===== STATE / DATA =====
const playerName = localStorage.getItem("playerName");
let currentOpponent = null;
let currentPlayerHP = 100;
let currentOpponentHP = 100;


// ===== FUNCTIONS =====
function greeting(name) {
  return "Привет, " + name;
}

const showScreen = function (screenId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((screen) => {
    if (screen.id === screenId) {
      screen.classList.remove("hidden");
    } else {
      screen.classList.add("hidden");
    }
  });
};


// ===== INIT (код, который выполняется сразу) =====
if (!playerName) {
  showScreen("registration");
} else {
  showScreen("main");
    playerGreeting.textContent = greeting(playerName);
  characterName.textContent = playerName;
  if (!localStorage.getItem("wins")) {
    localStorage.setItem("wins", "0");
  }

  if (!localStorage.getItem("losses")) {
    localStorage.setItem("losses", "0");
  }
  wins.textContent = localStorage.getItem("wins");
  losses.textContent = localStorage.getItem("losses");

  if (localStorage.getItem("avatarSrc")) {
    characterAvatar.src = localStorage.getItem("avatarSrc");
    battleCharacterAvatar.src = localStorage.getItem("avatarSrc");
  }

  // if (localStorage.getItem("opponentSrc")) {
  //   opponentAvatar.src = localStorage.getItem("opponentSrc");
  // }
}


  // ===== EVENT LISTENERS =====
  settingsBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
      showScreen("settings");
    });
  });

characterBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        showScreen("character");
    });
});


backToMainBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        showScreen("main");
    });
});

function getRandomOpponent() {
  const randomIndex = Math.floor(Math.random() * opponents.length);
  return opponents[randomIndex];
}

startBattleBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
      currentPlayerHP = 100;
    currentOpponentHP = 100;
    playerHP.style.width = currentPlayerHP + "%";
    opponentHP.style.width = currentOpponentHP + "%";
    playerHealthScore.textContent = currentPlayerHP;
    opponentHealthScore.textContent = currentOpponentHP;
      showScreen("battle");
      currentOpponent = getRandomOpponent();
      opponentAvatar.src = currentOpponent.img;
      battlePlayerName.textContent = playerName;
    battleOpponentName.textContent = currentOpponent.name;
    });
})




settingsSaveBtn.addEventListener("click", () => {
    saveNameAndGoToMain(settingsNameInput.value);
});

startBtn.addEventListener("click", () => {
    saveNameAndGoToMain(playerNameInput.value);
});


function saveNameAndGoToMain(name) {
    if (name.trim() !== "") {
      localStorage.setItem("playerName", name.trim());
      showScreen("main");
        playerGreeting.textContent = greeting(name.trim());
        characterName.textContent = name.trim();
    } else {
      alert("Введите имя");
    }
}


changeAvatarBtn.addEventListener("click", () => {
  characterImages.innerHTML = "";
  characterAvatars.forEach((avatar) => {
    characterImages.innerHTML += `<img src="${avatar}" class="character-avatar-img" alt="character-avatar-img" width="200" height="200">
    <button class="change-new-avatar-btn"><</button>`;
  })
  const characterAvatarImg = document.querySelectorAll(".character-avatar-img");
  characterAvatarImg.forEach((avatar) => {
    avatar.addEventListener("click", () => {
      localStorage.setItem("avatarSrc", avatar.src);
      characterAvatar.src = avatar.src;
      battleCharacterAvatar.src = avatar.src;
    });
  });
});


attackBtn.addEventListener("click", () => {
  const attackZone = document.querySelector('input[name="attack-zone"]:checked');
  const defenseZone = document.querySelectorAll('input[name="defense-zone"]:checked');
  const defenseZones = Array.from(defenseZone);
  if (!attackZone || defenseZones.length !== 2) {
    alert("Выберите зону атаки и/или защиту");
    return;
  }
  const defenseValues = defenseZones.map((zone) => {
    return zone.value;
  });
  const opponentAttackZone = getOpponentAttackZone();
  const opponentDefenseZones = getOpponentDefenseZones();
  console.log(attackZone.value);
  console.log(defenseValues);

  if (!opponentDefenseZones.includes(attackZone.value)) {
    let damage = getRandomDamage();
    const criticalHit = isCriticalHit();
    if (criticalHit) {
      damage *= 1.5;
    }
    currentOpponentHP -= damage;
  }

  if (!defenseValues.includes(opponentAttackZone)) {
    let damage = getRandomDamage();
    const criticalHit = isCriticalHit();
    if (criticalHit) {
      damage *= 1.5;
    }
    currentPlayerHP -= damage;
  }

  playerHP.style.width = currentPlayerHP + "%";
  opponentHP.style.width = currentOpponentHP + "%";
  playerHealthScore.textContent = currentPlayerHP;
  opponentHealthScore.textContent = currentOpponentHP;
});



// if (currentPlayerHP <= 0 || currentOpponentHP <= 0) {
//   showScreen("end");
// }

function getOpponentAttackZone() {
  const randomIndex = Math.floor(Math.random() * currentOpponent.attack.length);
  return currentOpponent.attack[randomIndex];
}

function getOpponentDefenseZone() {
  const randomIndex = Math.floor(Math.random() * currentOpponent.defense.length);
  return currentOpponent.defense[randomIndex];
}


function getOpponentDefenseZones() {
  const firstZone = getOpponentDefenseZone();
  let secondZone = getOpponentDefenseZone();
  while (firstZone === secondZone) {
    secondZone = getOpponentDefenseZone();
  }
  return [firstZone, secondZone];
}


function getRandomDamage() {
  const randomNumber = Math.floor(Math.random() * 11) + 10;
  return randomNumber;
}


function isCriticalHit() {
  let criticalHit = false;
  const randomNumber = Math.floor(Math.random() < 0.15);
  if (randomNumber <= 14) {
    criticalHit = true;
  }
  return criticalHit;
}
// changeOpponentBtn.addEventListener("click", () => {
//   opponentImages.innerHTML = "";
//   opponents.forEach((opponent) => {
//     opponentImages.innerHTML += `<img src="${opponent}" class="opponent-avatar-img" alt="opponent-avatar-img" width="200" height="200">
//     <button class="change-new-opponent-btn"><</button>`;
//   });
//   const opponentAvatarImg = document.querySelectorAll(".opponent-avatar-img");
//   opponentAvatarImg.forEach((opponent) => {
//     opponent.addEventListener("click", () => {
//       localStorage.setItem("opponentSrc", opponent.src);
//       const opponentAvatar = document.getElementById("opponent-avatar");
//       opponentAvatar.src = opponent.src;
//     });
//   });
// });







