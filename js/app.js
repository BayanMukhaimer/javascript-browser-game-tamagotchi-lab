const state = {
  boredom: 0,
  hunger: 0,
  sleepiness: 0
};

let timer;
let gameOver;

const boredomStatEl = document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl = document.getElementById('sleepiness-stat');

const playBtnEl = document.getElementById('play');
const feedBtnEl = document.getElementById('feed');
const lightsBtnEl = document.getElementById('sleep');

const gameMessageEl = document.getElementById('message');
const resetBtnEl = document.getElementById('restart');

console.log('Boredom Stat:', boredomStatEl);
console.log('Hunger Stat:', hungerStatEl);
console.log('Sleepiness Stat:', sleepinessStatEl);
console.log('Play Button:', playBtnEl);
console.log('Feed Button:', feedBtnEl);
console.log('Lights Button:', lightsBtnEl);
console.log('Game Message:', gameMessageEl);
console.log('Reset Button:', resetBtnEl);

function init() {
  console.log("init function called ✅");
gameMessageEl.classList.add('hidden');
  resetBtnEl.classList.add('hidden');
state.boredom = 0;
  state.hunger = 0;
  state.sleepiness = 0;
  gameOver = false;
  timer = setInterval(runGame, 2000);
  render();
}

function runGame() {
  console.log("The game is running! 🕹️");
}

init();

function render() {
    boredomStatEl.textContent = state.boredom;
  hungerStatEl.textContent = state.hunger;
  sleepinessStatEl.textContent = state.sleepiness;
}

function updateStates() {
    state.boredom += getRandomInt(0, 3);
  state.hunger += getRandomInt(0, 3);
  state.sleepiness += getRandomInt(0, 3);
}

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function runGame() {
  updateStates();
  render();
}


function checkGameOver() {
  if (
    state.boredom >= 10 ||
    state.hunger >= 10 ||
    state.sleepiness >= 10
  ) {
    gameOver = true;
  }
}


function runGame() {
  updateStates();
  checkGameOver();
  render();
}


function render() {
  boredomStatEl.textContent = state.boredom;
  hungerStatEl.textContent = state.hunger;
  sleepinessStatEl.textContent = state.sleepiness;

  if (gameOver) {
    clearInterval(timer); 
    gameMessageEl.classList.remove('hidden');
    resetBtnEl.classList.remove('hidden');
  }
}

function playBtnClick() {
  state.boredom = 0;   
  render();        
}
playBtnEl.addEventListener('click', playBtnClick);


function feedBtnClick() {
  state.hunger = 0;
  render();
}
feedBtnEl.addEventListener('click', feedBtnClick);


function lightsBtnClick() {
  state.sleepiness = 0;
  render();
}
lightsBtnEl.addEventListener('click', lightsBtnClick);

resetBtnEl.addEventListener('click', init);
