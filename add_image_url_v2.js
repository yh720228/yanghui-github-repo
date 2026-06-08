(async () => {
  const result = { success: false, logs: [] };
  const imageUrl = "https://petlibro.com/cdn/shop/files/AF203-_-_-_Compressify.io_e35eee57-17f6-4610-a51d-1f5001a96ad7.png?v=1764926494&width=1500";

  const allElements = (root) => {
    let res = Array.from(root.querySelectorAll('*'));
    const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
    for (let sr of shadowRoots) {
      res = res.concat(allElements(sr));
    }
    return res;
  };

  try {
    const elements = allElements(document.body);
    // Find the "Add" button in Media section. It's often "Upload new" or similar.
    // Based on snapshot ref=e57: "上传新内容"
    const addMediaBtn = elements.find(el => el.tagName === 'BUTTON' && (el.innerText === '上传新内容' || el.innerText === 'Add' || el.innerText.includes('Upload new')));
    
    if (addMediaBtn) {
      addMediaBtn.click();
      result.logs.push("Clicked Add Media button");
      await new Promise(r => setTimeout(r, 1000));
      
      const postClickElements = allElements(document.body);
      // Look for "Add from URL" in the dropdown/popover
      const addUrlBtn = postClickElements.find(el => (el.tagName === 'BUTTON' || el.tagName === 'SPAN') && (el.innerText === '从 URL 添加' || el.innerText === 'Add from URL' || el.innerText === '通过 URL 添加'));
      
      if (addUrlBtn) {
        addUrlBtn.click();
        result.logs.push("Clicked Add from URL");
        await new Promise(r => setTimeout(r, 1000));
        
        const inputsAfter = allElements(document.body).filter(el => el.tagName === 'INPUT');
        const urlInput = inputsAfter.find(i => i.placeholder && (i.placeholder.includes('http') || i.placeholder.includes('URL')));
        
        if (urlInput) {
          urlInput.value = imageUrl;
          urlInput.dispatchEvent(new Event('input', { bubbles: true }));
          urlInput.dispatchEvent(new Event('change', { bubbles: true }));
          result.logs.push("Entered URL: " + imageUrl);
          await new Promise(r => setTimeout(r, 500));
          
          const confirmBtns = allElements(document.body).filter(el => el.tagName === 'BUTTON');
          const confirmBtn = confirmBtns.find(b => b.innerText === '添加文件' || b.innerText === 'Add file');
          
          if (confirmBtn) {
            confirmBtn.click();
            result.logs.push("Confirmed media addition");
            await new Promise(r => setTimeout(r, 2000)); // Wait for media to process
            
            // Now click Save
            const saveBtns = allElements(document.body).filter(el => el.tagName === 'BUTTON');
            const saveBtn = saveBtns.find(b => (b.innerText === '保存' || b.innerText === 'Save') && !b.disabled);
            if (saveBtn) {
              saveBtn.click();
              result.logs.push("Clicked Save");
              result.success = true;
            } else {
              result.logs.push("Save button not found or disabled");
            }
          } else {
            result.logs.push("Confirm button not found");
          }
        } else {
          result.logs.push("URL input not found");
        }
      } else {
        result.logs.push("Add from URL option not found");
      }
    } else {
      result.logs.push("Add Media button not found");
    }
  } catch (e) {
    result.logs.push("Error: " + e.message);
  }
  return result;
})()
