(async () => {
  const addButton = document.querySelector('button[id^="PolarisPopoverslot"]'); // Common pattern
  // Actually, let's just find any button with "Add" or "上传新内容"
  const btns = Array.from(document.querySelectorAll('button'));
  const target = btns.find(b => b.textContent.includes('上传新内容') || b.textContent.includes('Add'));
  if (target) {
    target.click();
    await new Promise(r => setTimeout(r, 1000));
    const items = Array.from(document.querySelectorAll('button, [role="menuitem"]'));
    const fromUrl = items.find(i => i.textContent.includes('Add from URL') || i.textContent.includes('从 URL 添加'));
    if (fromUrl) {
      fromUrl.click();
      return { success: true };
    }
  }
  return { error: 'Not found' };
})()