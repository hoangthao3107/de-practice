import { debounce } from "./debounce";
import { searchCharacters } from "./api";

const input = document.querySelector("#search");
const statusEl = document.querySelector("#status");
const resultsEl = document.querySelector("#results");

let currentController;
const DEBOUNCE_MS = 300;
const API_URL = "https://rickandmortyapi.com/api/character/?name=";

async function handleInput(event) {
  try {
    const query = event.target.value.trim();
    if (query === "") {
      setStatus("");
      render([]);
      currentController?.abort();
      return;
    }

    setStatus("Loading...");

    currentController?.abort();
    currentController = new AbortController();

    const characters = await searchCharacters(query, currentController.signal);
    showResults(characters);
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }
    setStatus("Something went wrong");
    console.error(error);
  }
}

function showResults(characters) {
  setStatus(characters.length === 0 ? "No characters found" : "");
  render(characters);
}

function setStatus(message) {
  statusEl.textContent = message;
}

input.addEventListener("input", debounce(handleInput, DEBOUNCE_MS));

function render(characters) {
  resultsEl.innerHTML = "";
  const lis = characters.map((character) => {
    const li = document.createElement("li");
    li.textContent = character.name;
    return li;
  });
  resultsEl.append(...lis);
}
