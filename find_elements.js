(async () => {
  const textareas = Array.from(document.querySelectorAll('textarea'));
  const promptBox = textareas.find(t => t.placeholder?.includes('内容') || t.placeholder?.includes('输入') || t.offsetParent !== null);
  
  const settingsText = Array.from(document.querySelectorAll('*')).find(el => el.textContent.includes('720p') && el.textContent.includes('5s'));
  
  return {
    promptBox: promptBox ? { tagName: promptBox.tagName, placeholder: promptBox.placeholder, className: promptBox.className } : null,
    settingsText: settingsText ? { tagName: settingsText.tagName, text: settingsText.textContent, className: settingsText.className } : null
  };
})()