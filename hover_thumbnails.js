(async () => {
  const thumbnails = Array.from(document.querySelectorAll('[class*="Thumbnail"], [class*="item"] img'));
  for (const t of thumbnails) {
    t.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    await new Promise(r => setTimeout(r, 100)); // wait a bit for tooltip
    const tooltips = document.querySelectorAll('[class*="tooltip"], [class*="popover"]');
    for (const tp of tooltips) {
       if (tp.innerText.includes('Scene 1')) {
         t.click();
         return "Found and clicked Scene 1";
       }
    }
  }
  return "Not found in thumbnails";
})()