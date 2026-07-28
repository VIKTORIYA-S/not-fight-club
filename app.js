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
const draws = document.getElementById("draws");
const battleCharacterAvatar = document.getElementById("battle-character-avatar");
const opponentAvatar = document.getElementById("opponent-avatar");
const battlePlayerName = document.getElementById("battle-player-name");
const battleOpponentName = document.getElementById("battle-opponent-name");
const playerHP = document.getElementById("player-health-bar");
const opponentHP = document.getElementById("opponent-health-bar");
const playerHealthScore = document.getElementById("player-health-score");
const opponentHealthScore = document.getElementById("opponent-health-score");
const attackBtn = document.getElementById("attack-btn");
const attackZone = document.querySelectorAll(".attack-zone");
const defenseZone = document.querySelectorAll(".defense-zone");
const battleLog = document.getElementById("battle-log");
const battleBackBtn = document.getElementById("battle-back-btn");
const resultModal = document.getElementById("result-modal");
const resultModalText = document.getElementById("result-modal-text");
const resultModalCloseBtn = document.getElementById("result-modal-close-btn");
const audioGameOver = new Audio("audio/game-over.mp3");
const audioWin = new Audio("audio/win.mp3");
const audioBattle = new Audio("audio/battle.mp3");
const audioDraw = new Audio("audio/draw.mp3");
const continueBattleModal = document.getElementById("continue-battle-modal");
const continueBattleYesBtn = document.getElementById("continue-battle-yes-btn");
const continueBattleNoBtn = document.getElementById("continue-battle-no-btn");


const characterAvatars = [
  "image/star-wars-1.webp",
  "image/star-wars-2.png",
  "image/star-wars-5.png",
  "image/star-wars-6.png",
  "image/star-wars-7.png",
  "image/star-wars-8.png",
];


const opponents = [
  {
    name: "Kentarius",
    img: "image/Kentarius.jpg",
    attack: ["Head", "Body", "Legs"],
    defense: ["Neck", "Belly"],
  },
  {
    name: "Stormtrooper",
    img: "image/Stormtrooper.webp",
    attack: ["Neck", "Body", "Belly"],
    defense: ["Head", "Legs"],
  },
  {
    name: "Hammer",
    img: "image/Hammer.jpg",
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

  if (!localStorage.getItem("draws")) {
    localStorage.setItem("draws", "0");
  }
  wins.textContent = localStorage.getItem("wins");
  losses.textContent = localStorage.getItem("losses");
  draws.textContent = localStorage.getItem("draws");

  if (localStorage.getItem("avatarSrc")) {
    characterAvatar.src = localStorage.getItem("avatarSrc");
    battleCharacterAvatar.src = localStorage.getItem("avatarSrc");
  }

  if (localStorage.getItem("battleInProgress") === "true") {
    restoreBattle();
  } else {
    showScreen("main");
  }
}

function restoreBattle() {
    showScreen("battle");
    currentPlayerHP = Number(localStorage.getItem("battlePlayerHP"));
    currentOpponentHP = Number(localStorage.getItem("battleOpponentHP"));
    currentOpponent = JSON.parse(localStorage.getItem("currentOpponent"));
    battleLog.innerHTML = localStorage.getItem("battleLog");
    playerHP.style.width = currentPlayerHP + "%";
    opponentHP.style.width = currentOpponentHP + "%";
    playerHealthScore.textContent = currentPlayerHP;
    opponentHealthScore.textContent = currentOpponentHP;
    battlePlayerName.textContent = localStorage.getItem("playerName");
    battleOpponentName.textContent = currentOpponent.name;
    opponentAvatar.src = currentOpponent.img;
}

continueBattleYesBtn.addEventListener("click", () => {
  continueBattleModal.classList.add("hidden");
  restoreBattle();
})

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

resultModalCloseBtn.addEventListener("click", () => {
  resultModal.classList.add("hidden");
});

function getRandomOpponent() {
  const randomIndex = Math.floor(Math.random() * opponents.length);
  return opponents[randomIndex];
}

function startNewBattle() {
  resultModal.classList.add("hidden");
  battleBackBtn.classList.add("hidden");
  attackBtn.disabled = false;
  attackZone.forEach((zone) => {
    zone.checked = false;
  });
  defenseZone.forEach((zone) => {
    zone.checked = false;
  });
  battleLog.innerHTML = "";
  localStorage.setItem("battleLog", "");
  localStorage.setItem("battleInProgress", "true");
  currentPlayerHP = 100;
  currentOpponentHP = 100;
  localStorage.setItem("battlePlayerHP", currentPlayerHP);
  localStorage.setItem("battleOpponentHP", currentOpponentHP);
  playerHP.style.width = currentPlayerHP + "%";
  opponentHP.style.width = currentOpponentHP + "%";
  playerHealthScore.textContent = currentPlayerHP;
  opponentHealthScore.textContent = currentOpponentHP;
  showScreen("battle");
  currentOpponent = getRandomOpponent();
  localStorage.setItem("currentOpponent", JSON.stringify(currentOpponent));
  opponentAvatar.src = currentOpponent.img;
  battlePlayerName.textContent = localStorage.getItem("playerName");
  battleOpponentName.textContent = currentOpponent.name;
}

startBattleBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    console.log(localStorage.getItem("battleInProgress"));
    if (localStorage.getItem("battleInProgress") === "true") {
      console.log("showing modal");
      continueBattleModal.classList.remove("hidden");
    } else {
      startNewBattle();
    }
  });
});

continueBattleNoBtn.addEventListener("click", () => {
  continueBattleModal.classList.add("hidden");
  startNewBattle();
});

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
    showResultModal("Введите имя");
  }
}

changeAvatarBtn.addEventListener("click", () => {
  characterImages.innerHTML = "";
  characterAvatars.forEach((avatar) => {
    characterImages.innerHTML += `<img src="${avatar}" class="character-avatar-img" alt="character-avatar-img" width="200" height="200">`;
  });
  const characterAvatarImg = document.querySelectorAll(".character-avatar-img");
  characterAvatarImg.forEach((avatar) => {
    avatar.addEventListener("click", () => {
      localStorage.setItem("avatarSrc", avatar.src);
      characterAvatar.src = avatar.src;
      battleCharacterAvatar.src = avatar.src;
      characterImages.innerHTML = "";
    });
  });
});

attackBtn.addEventListener("click", () => {
  const selectedAttackZone = document.querySelector(
    'input[name="attack-zone"]:checked',
  );
  const checkedDefenseZones = document.querySelectorAll(
    'input[name="defense-zone"]:checked',
  );
  const defenseZones = Array.from(checkedDefenseZones);
  if (!selectedAttackZone || defenseZones.length !== 2) {
    showResultModal("Выберите одну зону атаки и две зоны защиты");
    audioBattle.pause();
    audioBattle.currentTime = 0;
    return;
  }
  audioBattle.play();
  const defenseValues = defenseZones.map((zone) => {
    return zone.value;
  });
  const opponentAttackZone = getOpponentAttackZone();
  const opponentDefenseZones = getOpponentDefenseZones();

  const criticalHit = isCriticalHit();

  if (!opponentDefenseZones.includes(selectedAttackZone.value) || criticalHit) {
    let damage = getRandomDamage();
    if (criticalHit) {
      damage *= 1.5;
    }
    currentOpponentHP -= damage;
    if (criticalHit) {
      addLogEntry(
        `<span class="log-player-name">${localStorage.getItem("playerName")}</span> ударил <span class="log-opponent-name">${currentOpponent.name}</span> в <span class="log-zone">${selectedAttackZone.value}</span> и нанёс <span class="log-damage">${damage}</span> урона. <span class="log-critical">Удар был критический!</span>`,
      );
    } else {
      addLogEntry(
        `<span class="log-player-name">${localStorage.getItem("playerName")}</span> ударил <span class="log-opponent-name">${currentOpponent.name}</span> в <span class="log-zone">${selectedAttackZone.value}</span> и нанёс <span class="log-damage">${damage}</span> урона.`,
      );
    }
  } else {
    addLogEntry(
      `<span class="log-player-name">${localStorage.getItem("playerName")}</span> ударил <span class="log-opponent-name">${currentOpponent.name}</span> в <span class="log-zone">${selectedAttackZone.value}</span>, но <span class="log-opponent-name">${currentOpponent.name}</span> защитил <span class="log-zone">${selectedAttackZone.value}</span>.`,
    );
  }
// //////////////////////////////////////////////////////////////////////////////////////////////
  if (currentOpponentHP < 0 && currentPlayerHP < 0) {
    currentOpponentHP = 0;
    currentPlayerHP = 0;
    attackBtn.disabled = true;
    opponentHealthScore.textContent = 0;
    playerHealthScore.textContent = 0;
    let newDraws = Number(localStorage.getItem("draws"));
    newDraws += 1;
    localStorage.setItem("draws", newDraws);
    draws.textContent = localStorage.getItem("draws");
    localStorage.setItem("battleInProgress", "false");
    showResultModal("Ничья!");
    audioBattle.pause();
    audioBattle.currentTime = 0;
    audioDraw.play();
    battleBackBtn.classList.remove("hidden");
  } else if (currentOpponentHP < 0) {
    attackBtn.disabled = true;
    currentOpponentHP = 0;
    opponentHealthScore.textContent = 0;
    let newWins = Number(localStorage.getItem("wins"));
    newWins += 1;
    localStorage.setItem("wins", newWins);
    wins.textContent = localStorage.getItem("wins");
    localStorage.setItem("battleInProgress", "false");
    showResultModal("Победа!");
    audioBattle.pause();
    audioBattle.currentTime = 0;
    audioWin.play();
    battleBackBtn.classList.remove("hidden");
  } else if (currentPlayerHP < 0) {
    currentPlayerHP = 0;
    attackBtn.disabled = true;
    playerHealthScore.textContent = 0;
    let newLosses = Number(localStorage.getItem("losses"));
    newLosses += 1;
    localStorage.setItem("losses", newLosses);
    losses.textContent = localStorage.getItem("losses");
    localStorage.setItem("battleInProgress", "false");
    showResultModal("К сожалению, вы проиграли");
    audioBattle.pause();
    audioBattle.currentTime = 0;
    audioGameOver.play();
    battleBackBtn.classList.remove("hidden");
  }

  // ///////////////////////////////////////////////////////////////////////////////////////////////

  // if (currentOpponentHP < 0) {
  //   attackBtn.disabled = true;
  //   currentOpponentHP = 0;
  //   opponentHealthScore.textContent = 0;
  //   let newWins = Number(localStorage.getItem("wins"));
  //   newWins += 1;
  //   localStorage.setItem("wins", newWins);
  //   wins.textContent = localStorage.getItem("wins");
  //   localStorage.setItem("battleInProgress", "false");
  //   showResultModal("Победа!");
  //   audioBattle.pause();
  //   audioBattle.currentTime = 0;
  //   audioWin.play();
  //   battleBackBtn.classList.remove("hidden");
  // }

  const opponentCriticalHit = isCriticalHit();

  if (!defenseValues.includes(opponentAttackZone) || opponentCriticalHit) {
    let damage = getRandomDamage();
    if (opponentCriticalHit) {
      damage *= 1.5;
    }
    currentPlayerHP -= damage;
    if (opponentCriticalHit) {
      addLogEntry(
        `<span class="log-opponent-name">${currentOpponent.name}</span> ударил <span class="log-player-name">${localStorage.getItem("playerName")}</span> в <span class="log-zone">${opponentAttackZone}</span> и нанёс <span class="log-damage">${damage}</span> урона. <span class="log-critical">Удар был критический!</span>`,
      );
    } else {
      addLogEntry(
        `<span class="log-opponent-name">${currentOpponent.name}</span> ударил <span class="log-player-name">${localStorage.getItem("playerName")}</span> в <span class="log-zone">${opponentAttackZone}</span> и нанёс <span class="log-damage">${damage}</span> урона.`,
      );
    }
  } else {
    addLogEntry(
      `<span class="log-opponent-name">${currentOpponent.name}</span> ударил <span class="log-player-name">${localStorage.getItem("playerName")}</span> в <span class="log-zone">${opponentAttackZone}</span>, но <span class="log-player-name">${localStorage.getItem("playerName")}</span> защитил <span class="log-zone">${opponentAttackZone}</span>.`,
    );
  }

  // if (currentPlayerHP < 0) {
  //   currentPlayerHP = 0;
  //   attackBtn.disabled = true;
  //   playerHealthScore.textContent = 0;
  //   let newLosses = Number(localStorage.getItem("losses"));
  //   newLosses += 1;
  //   localStorage.setItem("losses", newLosses);
  //   losses.textContent = localStorage.getItem("losses");
  //   localStorage.setItem("battleInProgress", "false");
  //   showResultModal("К сожалению, вы проиграли");
  //   audioBattle.pause();
  //   audioBattle.currentTime = 0;
  //   audioGameOver.play();
  //   battleBackBtn.classList.remove("hidden");
  // }

  playerHP.style.width = currentPlayerHP + "%";
  opponentHP.style.width = currentOpponentHP + "%";
  playerHealthScore.textContent = currentPlayerHP;
  opponentHealthScore.textContent = currentOpponentHP;

  localStorage.setItem("battlePlayerHP", currentPlayerHP);
  localStorage.setItem("battleOpponentHP", currentOpponentHP);

  localStorage.setItem("currentOpponent", JSON.stringify(currentOpponent));
  localStorage.setItem("battleLog", battleLog.innerHTML);

attackZone.forEach((zone) => {
  zone.checked = false;
});
defenseZone.forEach((zone) => {
  zone.checked = false;
});

  setTimeout(() => {
    audioBattle.pause();
    audioBattle.currentTime = 0;
  }, 2500);

});

function getOpponentAttackZone() {
  const randomIndex = Math.floor(Math.random() * currentOpponent.attack.length);
  return currentOpponent.attack[randomIndex];
}

function getOpponentDefenseZone() {
  const randomIndex = Math.floor(
    Math.random() * currentOpponent.defense.length,
  );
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
  const randomNumber = Math.floor(Math.random() * 100);
  if (randomNumber <= 14) {
    criticalHit = true;
  }
  return criticalHit;
}

// Журнал описания боя
function addLogEntry(text) {
  battleLog.innerHTML += `<p>${text}</p>`;
}


function showResultModal(text) {
  resultModal.classList.remove("hidden");
  resultModalText.textContent = text;
}

