const input = document.querySelector("#search");
const status = document.querySelector("#status");
const results = document.querySelector("#results");

let currentController;

async function handleInput(event) {
  try {
    const text = event.target.value.trim();
    if (text === "") {
      setStatus("");
      render([]);
      currentController?.abort();
      return;
    }

    setStatus("Loading...");

    currentController?.abort();
    currentController = new AbortController();

    const characters = await searchCharacters(text, currentController.signal);
    if (characters.length === 0) {
      setStatus("No characters found");
    } else {
      setStatus("");
    }

    render(characters);
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }
    setStatus("Something went wrong");
    console.error(error);
  }
}

function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

function setStatus(message) {
  status.textContent = message;
}

input.addEventListener("input", debounce(handleInput, 300));

async function searchCharacters(name, signal) {
  const response = await fetch(
    `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(name)}`,
    { signal },
  );

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error("Failed fetching data");
  }

  const data = await response.json();
  return data.results;
}

function render(characters) {
  results.innerHTML = "";
  const lis = characters.map((character) => {
    const li = document.createElement("li");
    li.textContent = character.name;
    return li;
  });
  results.append(...lis);
}
