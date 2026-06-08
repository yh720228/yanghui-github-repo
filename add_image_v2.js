(async () => {
  const log = [];
  const closeBtn = document.querySelector('button[aria-label="关闭"]') || document.querySelector('button[aria-label="Close"]');
  if (closeBtn) {
    closeBtn.click();
    log.push("Closed modal");
    await new Promise(r => setTimeout(r, 1000));
  }

  const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('上传新内容') || b.textContent.includes('Add'));
  if (addBtn) {
    addBtn.click();
    log.push("Clicked Add button");
    await new Promise(r => setTimeout(r, 1000));
    
    const fromUrl = Array.from(document.querySelectorAll('button, [role="menuitem"]')).find(i => i.textContent.includes('Add from URL') || i.textContent.includes('从 URL 添加'));
    if (fromUrl) {
      fromUrl.click();
      log.push("Clicked Add from URL");
      await new Promise(r => setTimeout(r, 1500));
      
      const input = document.querySelector('input[placeholder="https://"]');
      if (input) {
        input.value = "http://bedsurehome.com/cdn/shop/files/5_81dVg4lsGIL._AC_SL1500.jpg?v=1752030217";
        input.dispatchEvent(new Event('input', { bubbles: true }));
        log.push("Filled URL");
        
        await new Promise(r => setTimeout(r, 500));
        const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('添加文件') || b.textContent.includes('Add file'));
        if (submitBtn) {
          submitBtn.click();
          log.push("Clicked Add file");
          await new Promise(r => setTimeout(r, 3000));
          
          const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
          if (saveBtn && !saveBtn.disabled) {
             saveBtn.click();
             log.push("Clicked Save");
          }
        }
      }
    }
  }
  return { log };
})()