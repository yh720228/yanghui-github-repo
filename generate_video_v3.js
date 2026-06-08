(async () => {
  const promptText = "Extreme close-up, hand touching ancient jade artifact, golden energy flowing through carvings, museum exhibition, slow motion, hyper-detailed, 4K.";
  
  // 1. Find the prompt textarea
  // It usually has a placeholder like "描述您想生成的视频" or similar.
  const textarea = Array.from(document.querySelectorAll('textarea')).find(t => t.placeholder && t.placeholder.includes('描述'));
  if (!textarea) return { success: false, message: "Prompt textarea not found" };

  // 2. Clear and set prompt
  textarea.value = '';
  textarea.value = promptText;
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
  textarea.dispatchEvent(new Event('change', { bubbles: true }));

  // 3. Open settings if not open
  const settingsToggle = document.querySelector('.video-params-text');
  if (settingsToggle) {
    settingsToggle.click();
    await new Promise(r => setTimeout(r, 800));
  }

  // 4. Set Quality: "高质量"
  const hqBtn = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span')).find(el => el.textContent.trim() === '高质量');
  if (hqBtn) hqBtn.click();

  // 5. Set Duration: "5s"
  const fiveSec = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span')).find(el => el.textContent.trim() === '5s');
  if (fiveSec) fiveSec.click();

  // 6. Set Ratio: "16:9"
  const ratio169 = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button, span')).find(el => el.textContent.trim() === '16:9');
  if (ratio169) ratio169.click();

  await new Promise(r => setTimeout(r, 500));

  // 7. Click Generate
  const generateBtn = Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('生成') && el.textContent.includes('45'));
  if (generateBtn) {
    generateBtn.click();
    return { success: true, message: "Video generation started" };
  }

  return { success: false, message: "Generate button not found" };
})()