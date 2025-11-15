export function renderCapital(name: string) {
  console.log("Rendering capital:", name);
  const capitalEl = document.getElementById("capital");
  if (capitalEl) capitalEl.textContent = name;
}

export function renderFlag(flagUrl: string) {
  console.log("Rendering flag URL:", flagUrl);
  const img = document.getElementById("flag") as HTMLImageElement | null;
  if (img) {
    img.src = flagUrl;
    img.alt = "Country flag";
  }
}
