export function renderCapital(name) {
    console.log("Rendering capital:", name);
    const capitalEl = document.getElementById("capital");
    if (capitalEl)
        capitalEl.textContent = name;
}
export function renderFlag(flagUrl) {
    console.log("Rendering flag URL:", flagUrl);
    const img = document.getElementById("flag");
    if (img) {
        img.src = flagUrl;
        img.alt = "Country flag";
    }
}
