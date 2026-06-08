(async () => {
  const thumbnails = Array.from(document.querySelectorAll('.creation-item-card, [class*="Thumbnail"]'));
  return thumbnails.map((t, i) => ({
    index: i,
    text: t.innerText,
    hasScene1: t.innerText.includes('Scene 1')
  }));
})()