(async () => {
  const prompt = "Lively village workshop in Qujiang, traditional bamboo weaving, villagers and tourists interacting, sunny day, vibrant colors, 'Common Prosperity' lifestyle, 4K, epic.";
  
  // 1. Find the prompt textarea in the video generation section
  // It's the one before the "生成" button
  const textareas = Array.from(document.querySelectorAll('textarea'));
  const promptArea = textareas.find(ta => {
    const parent = ta.closest('div');
    return parent && parent.innerText.includes('生成');
  }) || textareas[0];

  if (!promptArea) return { error: "Prompt textarea not found" };
  
  // Clear and type
  promptArea.focus();
  promptArea.value = '';
  promptArea.value = prompt;
  promptArea.dispatchEvent(new Event('input', { bubbles: true }));
  promptArea.dispatchEvent(new Event('change', { bubbles: true }));

  // 2. Click settings to ensure "High Quality" if needed
  // The screenshot shows "1080p · 5s · 16:9"
  // Let's click the "1080p" part to open settings
  const settingsBtn = Array.from(document.querySelectorAll('div, span, button')).find(el => el.innerText && el.innerText.includes('1080p') && el.innerText.includes('5s'));
  if (settingsBtn) {
    settingsBtn.click();
    await new Promise(r => setTimeout(r, 1000));
    
    // Select "高画质" (High Quality) if it exists
    const highQualityBtn = Array.from(document.querySelectorAll('div, span, button')).find(el => el.innerText === '高画质' || el.innerText === 'High Quality');
    if (highQualityBtn) highQualityBtn.click();
    
    // Ensure 5s and 16:9 (usually defaults)
    const btn5s = Array.from(document.querySelectorAll('div, span, button')).find(el => el.innerText === '5s');
    if (btn5s) btn5s.click();
    const btn169 = Array.from(document.querySelectorAll('div, span, button')).find(el => el.innerText === '16:9');
    if (btn169) btn169.click();
  }

  // 3. Click the "生成" button
  const generateBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.innerText && btn.innerText.includes('生成'));
  if (generateBtn) {
    generateBtn.click();
    return { success: true, message: "Generate button clicked" };
  }

  return { error: "Generate button not found" };
})()