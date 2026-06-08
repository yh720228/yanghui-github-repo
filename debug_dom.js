(async () => {
  const cards = Array.from(document.querySelectorAll('[class*="asset-item"], [class*="card"]'));
  return { __result: cards.map(c => ({
    text: c.innerText,
    className: c.className,
    html: c.innerHTML.slice(0, 100)
  })) };
})()