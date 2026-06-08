(async () => {
  const buttons = Array.from(document.querySelectorAll('button'));
  const addFromUrlButton = buttons.find(b => b.textContent.includes('从 URL 添加') || b.textContent.includes('Add from URL'));
  if (addFromUrlButton) {
    addFromUrlButton.click();
    return { found: true, text: addFromUrlButton.textContent };
  }
  return { found: false, buttons: buttons.map(b => b.textContent).slice(0, 20) };
})()