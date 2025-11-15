import { setCountries } from "./logic/game.js";
import { fetchCountries } from "./api/fetchCountries.js";
async function init() {
    try {
        console.log("Fetching countries...");
        const countries = await fetchCountries();
        console.log("Countries fetched:", countries.length, countries[0]);
        setCountries(countries);
    }
    catch (err) {
        console.error("Failed to start game:", err);
        const capitalEl = document.getElementById("capital");
        if (capitalEl)
            capitalEl.textContent = "Failed to load data.";
    }
}
init();
