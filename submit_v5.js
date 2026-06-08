(async () => {
  const prompt = "Lively village workshop in Qujiang, traditional bamboo weaving, villagers and tourists interacting, sunny day, vibrant colors, 'Common Prosperity' lifestyle, 4K, epic.";
  
  const textarea = document.querySelector('textarea');
  if (!textarea) return { error: "Textarea not found" };

  // Focus and clear properly
  textarea.focus();
  textarea.select();
  document.execCommand('delete', false, null);
  textarea.value = prompt;
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
  textarea.dispatchEvent(new Event('change', { bubbles: true }));

  // Click generate
  const generateBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.innerText && btn.innerText.includes('生成'));
  if (generateBtn) {
    generateBtn.click();
    return { success: true };
  }
  return { error: "Generate button not found" };
})()