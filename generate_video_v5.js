(async () => {
  const promptText = "Extreme close-up, hand touching ancient jade artifact, golden energy flowing through carvings, museum exhibition, slow motion, hyper-detailed, 4K.";
  
  // 1. Set prompt
  const textarea = document.querySelector('textarea.el-textarea__inner') || document.querySelector('textarea');
  if (textarea) {
    textarea.value = '';
    textarea.value = promptText;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
  } else {
    return { success: false, message: "Textarea not found" };
  }

  // 2. Open settings
  const settingsToggle = document.querySelector('.video-params-text');
  if (settingsToggle) {
    settingsToggle.click();
    await new Promise(r => setTimeout(r, 1000));
  }

  // 3. Set Quality: "高质量" (High Quality)
  const hqBtn = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span')).find(el => el.textContent.trim() === '高质量');
  if (hqBtn) hqBtn.click();

  // 4. Set Duration: "5s"
  const fiveSec = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span')).find(el => el.textContent.trim() === '5s');
  if (fiveSec) fiveSec.click();

  // 5. Set Ratio: "16:9"
  const ratio169 = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span')).find(el => el.textContent.trim() === '16:9');
  if (ratio169) ratio169.click();

  await new Promise(r => setTimeout(r, 500));

  // 6. Click Generate
  const generateBtn = document.querySelector('.submit-btn-wrap button') || 
                      Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('生成'));
  
  if (generateBtn) {
    generateBtn.click();
    return { success: true, message: "Generate clicked" };
  }

  return { success: false, message: "Generate button not found" };
})()