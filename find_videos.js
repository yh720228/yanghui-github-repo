(async () => {
  const items = Array.from(document.querySelectorAll('.creation-item-card, [class*="CreationItem"]'));
  const results = items.map(item => {
    const text = item.innerText;
    const downloadBtn = item.querySelector('button[class*="download"], [class*="download"]');
    return {
      prompt: text,
      hasDownload: !!downloadBtn,
      rect: item.getBoundingClientRect()
    };
  });
  return results;
})()