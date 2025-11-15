import { renderCapital, renderFlag } from "../ui/changeDom.js";
import { Country } from "../interfaces/country.js";

let countries: Country[] = [];
let currentCountry: Country | null = null;
let score = 0;
let highScore = Number(localStorage.getItem("highScore") || 0);

export function newRound() {
  if (!countries.length) {
    console.warn("No countries available for new round!");
    return;
  }

  const randomIndex = Math.floor(Math.random() * countries.length);
  currentCountry = countries[randomIndex];

  renderCapital(currentCountry.capital?.[0] || "Unknown capital");
  renderFlag(currentCountry.flags.png);
}


export function checkAnswer(userInput: string) {
  if (!currentCountry) return false;

  return userInput.trim().toLowerCase() === currentCountry.name.common.toLowerCase();
}

export function setCountries(list: Country[]) {
  countries = list.filter(c => c.capital && c.capital.length > 0);
  newRound();
}

const inputEl = document.getElementById("userInput") as HTMLInputElement | null;
const buttonEl = document.getElementById("submit") as HTMLButtonElement | null;
const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("highScore");
const feedbackEl = document.getElementById("feedback");

if (scoreEl) scoreEl.textContent = score.toString();
if (highScoreEl) highScoreEl.textContent = highScore.toString();

function handleGuess() {
  if (!inputEl || !feedbackEl) return;

  const value = inputEl.value.trim();

  if (!currentCountry) return;

  if (checkAnswer(value)) {
    feedbackEl.textContent = `Correct! It was ${currentCountry.name.common}`;
    score += 1;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
  } else {
    feedbackEl.textContent = `Wrong! It was ${currentCountry.name.common}`;
    score = 0;
  }

  if (scoreEl) scoreEl.textContent = score.toString();
  if (highScoreEl) highScoreEl.textContent = highScore.toString();

  inputEl.value = "";
  newRound();
}

if (buttonEl) {
  buttonEl.addEventListener("click", handleGuess);
}

if (inputEl) {
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleGuess();
    }
  });
}