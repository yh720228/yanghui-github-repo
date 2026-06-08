(async () => {
  const items = Array.from(document.querySelectorAll('.creation-item-card, [class*="CreationItem"], [class*="item"]'));
  return items.map(item => {
    const text = item.innerText;
    return text;
  });
})()