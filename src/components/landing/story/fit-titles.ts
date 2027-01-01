// Inlined immediately after the steps, and measures again when web fonts arrive or the viewport
// changes.
export function fitStoryTitles() {
  const titles = [...document.querySelectorAll<HTMLElement>(".step h1, .step .card h2")];
  const sizeTitles = () => {
    for (const title of titles) title.style.removeProperty("font-size");
    const sizes = titles.map((title) => {
      const range = document.createRange();
      range.selectNodeContents(title);
      const width = range.getBoundingClientRect().width;
      const available = title.clientWidth - 4;
      if (available <= 0 || width <= available) return null;
      return Math.floor((Number.parseFloat(getComputedStyle(title).fontSize) * available) / width);
    });
    titles.forEach((title, i) => {
      if (sizes[i]) title.style.fontSize = `${sizes[i]}px`;
    });
  };
  sizeTitles();
  void document.fonts.ready.then(sizeTitles);
  window.addEventListener("resize", sizeTitles);
}
