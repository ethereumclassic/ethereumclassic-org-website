/**
 * A dot gets its <title> when the pointer reaches it. Link preview tools join every <title> in the
 * page's HTML into the page's own.
 */
document.addEventListener("pointerover", (event) => {
  const dot = event.target instanceof Element ? event.target.closest("circle[data-title]") : null;
  if (!dot || dot.firstChild) return;
  const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
  title.textContent = dot.getAttribute("data-title");
  dot.append(title);
});
