(async () => {
  const prompt = "Lively village workshop in Qujiang, traditional bamboo weaving, villagers and tourists interacting, sunny day, vibrant colors, 'Common Prosperity' lifestyle, 4K, epic.";
  const textbox = Array.from(document.querySelectorAll('div[role="textbox"]')).find(el => el.offsetParent !== null);
  
  if (!textbox) return { error: "Textbox div not found" };
  
  textbox.focus();
  textbox.innerText = prompt;
  textbox.dispatchEvent(new Event('input', { bubbles: true }));
  textbox.dispatchEvent(new Event('change', { bubbles: true }));
  
  await new Promise(r => setTimeout(r, 500));
  
  const generateBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.innerText && btn.innerText.includes('生成'));
  if (generateBtn) {
    generateBtn.click();
    return { success: true };
  }
  return { error: "Generate button not found" };
})()