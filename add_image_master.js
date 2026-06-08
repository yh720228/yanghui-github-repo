(async () => {
  const imageUrl = "https://image.chewy.com/catalog/general/images/frisco-interactive-flopping-fish-electronic-cat-toy-with-catnip/img-387041._AC_SX500_SY400_QL75_V1_.jpg";
  
  // Force remove modals
  const modals = document.querySelectorAll('[role="dialog"], .Polaris-Modal-Dialog__Modal');
  modals.forEach(m => m.remove());
  const backdrops = document.querySelectorAll('.Polaris-Backdrop');
  backdrops.forEach(b => b.remove());

  // Find Add button
  const btns = Array.from(document.querySelectorAll('button'));
  const addBtn = btns.find(b => b.textContent.includes('上传新内容') || b.textContent.includes('Add'));
  if (addBtn) {
    addBtn.click();
    await new Promise(r => setTimeout(r, 1000));
    
    const menuItems = Array.from(document.querySelectorAll('button, [role="menuitem"]'));
    const fromUrl = menuItems.find(i => i.textContent.includes('Add from URL') || i.textContent.includes('从 URL 添加'));
    if (fromUrl) {
      fromUrl.click();
      await new Promise(r => setTimeout(r, 1000));
      
      const input = document.querySelector('input[placeholder="https://"]');
      if (input) {
        input.value = imageUrl;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        await new Promise(r => setTimeout(r, 500));
        
        const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('添加文件') || b.textContent.includes('Add file'));
        if (submitBtn) {
          submitBtn.click();
          await new Promise(r => setTimeout(r, 3000));
          
          const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
          if (saveBtn && !saveBtn.disabled) {
            saveBtn.click();
            return { success: true, action: 'saved' };
          }
          return { success: true, action: 'added' };
        }
      }
    }
  }
  return { error: 'Failed' };
})()