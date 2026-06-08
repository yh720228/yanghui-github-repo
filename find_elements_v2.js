(async () => {
  const findElement = (selector, text) => {
    const els = Array.from(document.querySelectorAll(selector));
    if (text) return els.find(el => el.textContent.includes(text));
    return els[0];
  };

  const promptBox = document.querySelector('.kling-textarea textarea') || document.querySelector('textarea[placeholder*="描述"]') || document.querySelector('textarea[placeholder*="视频"]');
  const settingsBtn = Array.from(document.querySelectorAll('span, div, button')).find(el => el.textContent.trim() === '720p · 5s · 16:9 · 1');

  return {
    promptBox: promptBox ? { className: promptBox.className, placeholder: promptBox.placeholder } : null,
    settingsBtn: settingsBtn ? { className: settingsBtn.className, text: settingsBtn.textContent } : null
  };
})()