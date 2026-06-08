(async () => {
  const result = {
    step: "start",
    clickedAdd: false,
    clickedFromUrl: false,
    enteredUrl: false,
    clickedFinalAdd: false,
    debug: []
  };

  const findElement = (text, tag = "button") => {
    return Array.from(document.querySelectorAll(tag)).find(el => el.innerText.trim().includes(text));
  };

  // 1. Click "Add" button in media section
  const mediaSection = Array.from(document.querySelectorAll('div, section')).find(el => el.innerText.includes('媒体') || el.innerText.includes('Media'));
  if (mediaSection) {
    const addBtn = Array.from(mediaSection.querySelectorAll('button')).find(b => b.innerText.trim() === '添加' || b.innerText.trim() === 'Add');
    if (addBtn) {
      addBtn.click();
      result.clickedAdd = true;
      result.step = "clicked media add";
      
      // Wait for menu
      await new Promise(r => setTimeout(r, 1000));
      
      // 2. Click "Add from URL" in the menu
      // Shopify uses a popover. Let's find "Add from URL" or "从 URL 添加" in all elements.
      const fromUrlBtn = Array.from(document.querySelectorAll('*')).find(el => el.innerText.trim() === '从 URL 添加' || el.innerText.trim() === 'Add from URL');
      if (fromUrlBtn) {
        fromUrlBtn.click();
        result.clickedFromUrl = true;
        result.step = "clicked add from url";
        
        // Wait for dialog
        await new Promise(r => setTimeout(r, 1000));
        
        // 3. Enter URL
        const urlInput = document.querySelector('input[placeholder="https://"], .Polaris-TextField__Input');
        if (urlInput) {
          urlInput.value = "https://s.alicdn.com/@sc04/kf/H0033cb3b43064707acd92e18c44714a2y.jpg";
          urlInput.dispatchEvent(new Event('input', { bubbles: true }));
          urlInput.dispatchEvent(new Event('change', { bubbles: true }));
          result.enteredUrl = true;
          result.step = "entered url";
          
          // 4. Click final "Add" button
          const finalAddBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.trim() === 'Add' || b.innerText.trim() === '添加');
          if (finalAddBtn) {
            finalAddBtn.click();
            result.clickedFinalAdd = true;
            result.step = "clicked final add";
          }
        }
      }
    }
  }

  return { __result: result };
})()
