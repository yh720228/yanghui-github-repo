(async () => {
  // Close the modal if it exists
  const closeButtons = Array.from(document.querySelectorAll('button'));
  const modalClose = closeButtons.find(b => b.textContent.includes('关闭') || b.getAttribute('aria-label')?.includes('Close'));
  if (modalClose) modalClose.click();
  
  await new Promise(r => setTimeout(r, 500));
  
  // Find "Add from URL" - it's usually inside the "Add" button dropdown in the media section
  const mediaButtons = Array.from(document.querySelectorAll('button'));
  const addButton = mediaButtons.find(b => b.textContent.includes('上传新内容') || b.textContent.includes('Add'));
  if (addButton) {
    addButton.click();
    await new Promise(r => setTimeout(r, 500));
    const items = Array.from(document.querySelectorAll('[role="menuitem"], button'));
    const fromUrl = items.find(b => b.textContent.includes('Add from URL') || b.textContent.includes('从 URL 添加'));
    if (fromUrl) {
      fromUrl.click();
      return { success: true };
    }
  }
  
  return { error: 'Add from URL button not found' };
})()