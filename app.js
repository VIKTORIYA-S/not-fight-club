// ===== DOM ELEMENTS =====
const startBtn = document.querySelector("#registration-submit");
const playerNameInput = document.querySelector("#player-name-input");
const playerGreeting = document.querySelector("#player-greeting");
// const startBattleBtn = document.querySelector("#start-battle-btn");
const settingsBtn = document.querySelectorAll(".settings-btn");
// const settingsBackBtn = document.querySelector("#settings-back-btn");
const settingsNameInput = document.querySelector("#settings-name-input");
const settingsSaveBtn = document.querySelector("#settings-save-btn");
const characterName = document.getElementById("character-name");
const characterBtn = document.querySelectorAll(".character-btn");
const backToMainBtn = document.querySelectorAll(".back-to-main-btn");
const startBattleBtn = document.querySelectorAll(".start-battle-btn");

// ===== STATE / DATA =====
const playerName = localStorage.getItem("playerName");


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
}

if (!localStorage.getItem("wins")) {
  localStorage.setItem("wins", "0");
}

if (!localStorage.getItem("loses")) {
  localStorage.setItem("loses", "0");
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


startBattleBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        showScreen("battle");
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







