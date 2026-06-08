(async () => {
  const promptText = "Cinematic drone shot, early morning fog over Qujiang river, underwater glowing ancient jade artifacts, high-speed time-lapse, transition to ancient civilization, 4K, photorealistic.";
  
  // 1. Fill Prompt
  const promptBox = document.querySelector('textarea.ant-input');
  if (promptBox) {
    promptBox.value = promptText;
    promptBox.dispatchEvent(new Event('input', { bubbles: true }));
    promptBox.dispatchEvent(new Event('change', { bubbles: true }));
    promptBox.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  // 2. Open Settings
  const settingsBtn = Array.from(document.querySelectorAll('*')).find(el => el.textContent.includes('5s') && el.textContent.includes('16:9'));
  if (settingsBtn) {
    settingsBtn.click();
    await new Promise(r => setTimeout(r, 1000)); // Wait for menu
    
    // 3. Select 10s
    const durationTabs = Array.from(document.querySelectorAll('.ant-radio-button-wrapper, span')).filter(el => el.textContent.trim() === '10s');
    if (durationTabs.length > 0) {
      durationTabs[durationTabs.length - 1].click(); // Pick the one in the menu
    }
    
    // 4. Select High Quality (高性能)
    const qualityTabs = Array.from(document.querySelectorAll('.ant-radio-button-wrapper, span')).filter(el => el.textContent.includes('高性能') || el.textContent.includes('High Quality') || el.textContent.includes('Professional'));
    if (qualityTabs.length > 0) {
      qualityTabs[qualityTabs.length - 1].click();
    }

    // 5. Select 16:9
    const aspectTabs = Array.from(document.querySelectorAll('.ant-radio-button-wrapper, span')).filter(el => el.textContent.trim() === '16:9');
    if (aspectTabs.length > 0) {
      aspectTabs[aspectTabs.length - 1].click();
    }
  }

  // 6. Click Generate
  const generateBtn = Array.from(document.querySelectorAll('button')).find(el => el.textContent.trim() === '生成' || el.textContent.trim() === 'Generate');
  if (generateBtn) {
    generateBtn.click();
    return "Generation started";
  }

  return "Settings adjusted or Prompt set, but Generate button click failed";
})()