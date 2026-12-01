const API_URL = "https://rickandmortyapi.com/api/character/?name=";

export async function searchCharacters(name, signal) {
  const response = await fetch(`${API_URL}${encodeURIComponent(name)}`, {
    signal,
  });

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error("Failed fetching data");
  }

  const data = await response.json();
  return data.results;
}
