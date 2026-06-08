(async () => {
  const prompt = "Lively village workshop in Qujiang, traditional bamboo weaving, villagers and tourists interacting, sunny day, vibrant colors, 'Common Prosperity' lifestyle, 4K, epic.";
  const ta = document.querySelector('textarea');
  if (!ta) return { error: "No textarea" };
  
  ta.focus();
  ta.value = prompt;
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  ta.dispatchEvent(new Event('change', { bubbles: true }));
  ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' })); // Trigger potential React listeners
  
  await new Promise(r => setTimeout(r, 500));
  
  const btns = Array.from(document.querySelectorAll('button'));
  const btn = btns.find(b => b.innerText.trim() === '生成' || b.innerText.includes('生成'));
  if (btn) {
    btn.click();
    return { success: true };
  }
  return { error: "No button" };
})()