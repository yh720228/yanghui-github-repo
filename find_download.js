(async () => {
  const items = Array.from(document.querySelectorAll('div, section, li')).filter(el => el.innerText && el.innerText.includes('Cinematic drone shot, early morning fog over Qujiang river'));
  const targetItem = items.find(el => el.innerText.includes('720p') || el.innerText.includes('1080p'));
  if (!targetItem) return { error: 'Item not found' };
  
  // Find download button within targetItem. Look for common download icon classes or attributes.
  // Or look for <a> tags with download attribute.
  const buttons = Array.from(targetItem.querySelectorAll('button, a'));
  // Often download buttons have a specific class or icon.
  // Let's try to find a button that looks like a download button.
  // Or just return the outerHTML of buttons to see.
  return buttons.map(b => ({
    text: b.innerText,
    className: b.className,
    html: b.outerHTML
  }));
})()