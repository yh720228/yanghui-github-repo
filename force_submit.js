(async () => {
  const prompt = "Lively village workshop in Qujiang, traditional bamboo weaving, villagers and tourists interacting, sunny day, vibrant colors, 'Common Prosperity' lifestyle, 4K, epic.";
  const ta = document.querySelector('textarea');
  if (!ta) return { error: "No textarea" };
  
  ta.focus();
  ta.select();
  document.execCommand('insertText', false, prompt);
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  
  await new Promise(r => setTimeout(r, 500));
  
  const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('生成'));
  if (btn) {
    btn.click();
    return { success: true };
  }
  return { error: "No button" };
})()