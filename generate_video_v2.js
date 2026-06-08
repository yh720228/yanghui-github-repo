(async () => {
  const promptText = "Extreme close-up, hand touching ancient jade artifact, golden energy flowing through carvings, museum exhibition, slow motion, hyper-detailed, 4K.";
  
  // Find the video prompt textarea
  const textareas = Array.from(document.querySelectorAll('textarea'));
  const targetTextarea = textareas.find(ta => ta.placeholder && (ta.placeholder.includes('描述') || ta.placeholder.includes('prompt')));
  
  if (!targetTextarea) {
    // Try the one with el-textarea__inner class
    const elTextarea = document.querySelector('.el-textarea__inner');
    if (elTextarea) {
      elTextarea.value = promptText;
      elTextarea.dispatchEvent(new Event('input', { bubbles: true }));
    } else {
      return { success: false, message: "Textarea not found" };
    }
  } else {
    targetTextarea.value = promptText;
    targetTextarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Click Settings if needed
  // Check if "720p · 5s · 16:9" is visible. If so, settings are already set or reachable.
  // We need "High Quality", "5s", "16:9".
  
  const settingsPanel = document.querySelector('.video-params-text');
  if (settingsPanel) {
     settingsPanel.click();
     await new Promise(r => setTimeout(r, 1000));
  }

  // Find "高质量" (High Quality)
  const hqBtn = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button')).find(el => el.textContent.trim() === '高质量');
  if (hqBtn) hqBtn.click();

  // Find "5s"
  const fiveSec = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button')).find(el => el.textContent.trim() === '5s');
  if (fiveSec) fiveSec.click();

  // Find "16:9"
  const ratio169 = Array.from(document.querySelectorAll('.el-radio-button__inner, .el-button')).find(el => el.textContent.trim() === '16:9');
  if (ratio169) ratio169.click();

  await new Promise(r => setTimeout(r, 1000));

  // Click Generate
  const generateBtn = Array.from(document.querySelectorAll('button')).find(el => el.textContent.includes('生成') || el.textContent.includes('Generate'));
  if (generateBtn) {
    generateBtn.click();
    return { success: true, message: "Generation started with prompt: " + promptText };
  }

  return { success: false, message: "Generate button not found" };
})()