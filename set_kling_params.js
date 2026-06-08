(async () => {
  const prompt = "Lively village workshop in Qujiang, traditional bamboo weaving, villagers and tourists interacting, sunny day, vibrant colors, 'Common Prosperity' lifestyle, 4K, epic.";
  
  // 1. Find the prompt textarea
  const textarea = document.querySelector('textarea') || document.querySelector('[placeholder*="描述"]');
  if (!textarea) return { error: "Prompt textarea not found" };
  
  textarea.value = prompt;
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
  textarea.dispatchEvent(new Event('change', { bubbles: true }));

  // 2. Find settings buttons
  // Duration: 5s, Ratio: 16:9, Quality: High Quality
  // These are often buttons or spans with text.
  
  // Click on the settings summary if it's a button to open the panel
  const settingsSummary = Array.from(document.querySelectorAll('*')).find(el => el.textContent && el.textContent.includes('5s') && el.textContent.includes('16:9'));
  if (settingsSummary) {
    settingsSummary.click();
    await new Promise(r => setTimeout(r, 500));
  }

  // Find and click 5s
  const btn5s = Array.from(document.querySelectorAll('button, span, div')).find(el => el.textContent === '5s');
  if (btn5s) btn5s.click();

  // Find and click 16:9
  const btn169 = Array.from(document.querySelectorAll('button, span, div')).find(el => el.textContent === '16:9');
  if (btn169) btn169.click();

  // High Quality (Professional Mode)
  const highQuality = Array.from(document.querySelectorAll('button, span, div')).find(el => el.textContent === '高画质' || el.textContent === '专业模式' || el.textContent === 'High Quality');
  if (highQuality) highQuality.click();

  return { success: true, promptSet: true };
})()