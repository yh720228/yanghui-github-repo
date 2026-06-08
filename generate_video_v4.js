(async () => {
  const promptText = "Extreme close-up, hand touching ancient jade artifact, golden energy flowing through carvings, museum exhibition, slow motion, hyper-detailed, 4K.";
  
  // 1. Set prompt
  const textarea = document.querySelector('textarea.el-textarea__inner');
  if (textarea) {
    textarea.value = promptText;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
  } else {
    return { success: false, message: "Textarea not found" };
  }

  // 2. Click Settings toggle if quality is not already "高质量"
  // The current display shows "720p · 5s · 16:9 · 1"
  // "高质量" usually changes 720p to 1080p or just says "高质量" in the panel.
  const settingsToggle = document.querySelector('.video-params-text');
  if (settingsToggle) {
    settingsToggle.click();
    await new Promise(r => setTimeout(r, 1000));
  }

  // 3. Find and click "高质量"
  const buttons = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span'));
  const hqBtn = buttons.find(el => el.textContent.trim() === '高质量' || el.textContent.trim() === 'High Quality');
  if (hqBtn) {
    hqBtn.click();
    await new Promise(r => setTimeout(r, 500));
  }

  // 4. Click Generate
  // Look for the big green button at the bottom
  const generateBtn = document.querySelector('.submit-btn-wrap button') || 
                      Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('生成') || el.textContent.includes('Generate'));
  
  if (generateBtn) {
    generateBtn.click();
    return { success: true, message: "Generate clicked" };
  }

  return { success: false, message: "Generate button not found" };
})()