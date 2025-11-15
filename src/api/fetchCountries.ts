import { Country } from "../interfaces/country.js";

export async function fetchCountries(): Promise<Country[]> {
  const url = "https://restcountries.com/v3.1/all?fields=name,capital,flags";
  console.log("Fetching from API:", url);

  const res = await fetch(url);

  if (!res.ok) {
    console.error("Fetch failed:", res.status);
    throw new Error("Failed to fetch countries");
  }

  const data: Country[] = await res.json();

  return data.filter(country => country.capital && country.capital.length > 0);
}