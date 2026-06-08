(() => {
  const item = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes('Cinematic drone shot, early morning fog over Qujiang river'));
  if (!item) return "NOT FOUND";
  const parent = item.parentElement;
  const buttons = Array.from(parent.querySelectorAll('button'));
  return buttons.map(b => b.title || b.getAttribute('aria-label') || b.className).join(', ');
})()