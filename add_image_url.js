(async () => {
  const result = { success: false, logs: [] };
  const imageUrl = "https://petlibro.com/cdn/shop/files/AF203-_-_-_Compressify.io_e35eee57-17f6-4610-a51d-1f5001a96ad7.png?v=1764926494&width=1500";

  function findByText(root, text, tag = "*") {
    const els = Array.from(root.querySelectorAll(tag));
    return els.find(el => el.innerText && el.innerText.trim() === text);
  }

  function findByPartialText(root, text, tag = "*") {
    const els = Array.from(root.querySelectorAll(tag));
    return els.find(el => el.innerText && el.innerText.includes(text));
  }

  const allButtons = (root) => {
    let res = Array.from(root.querySelectorAll('button, span, a'));
    const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
    for (let sr of shadowRoots) {
      res = res.concat(allButtons(sr));
    }
    return res;
  };

  try {
    const btns = allButtons(document.body);
    const addMediaBtn = btns.find(b => b.innerText && (b.innerText.includes('上传新内容') || b.innerText.includes('Add')));
    if (addMediaBtn) {
      addMediaBtn.click();
      result.logs.push("Clicked Add Media button");
      await new Promise(r => setTimeout(r, 1000));
      
      const dropdownBtns = allButtons(document.body);
      const addUrlBtn = dropdownBtns.find(b => b.innerText && (b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL') || b.innerText.includes('通过 URL 添加')));
      if (addUrlBtn) {
        addUrlBtn.click();
        result.logs.push("Clicked Add from URL");
        await new Promise(r => setTimeout(r, 1000));
        
        const inputs = Array.from(document.querySelectorAll('input')).concat(
           Array.from(document.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean).flatMap(sr => Array.from(sr.querySelectorAll('input')))
        );
        const urlInput = inputs.find(i => i.placeholder && (i.placeholder.includes('http') || i.placeholder.includes('URL')));
        if (urlInput) {
          urlInput.value = imageUrl;
          urlInput.dispatchEvent(new Event('input', { bubbles: true }));
          urlInput.dispatchEvent(new Event('change', { bubbles: true }));
          result.logs.push("Entered URL: " + imageUrl);
          await new Promise(r => setTimeout(r, 500));
          
          const confirmBtns = allButtons(document.body);
          const confirmBtn = confirmBtns.find(b => b.innerText && (b.innerText.includes('添加文件') || b.innerText.includes('Add file')));
          if (confirmBtn) {
            confirmBtn.click();
            result.logs.push("Confirmed media addition");
            result.success = true;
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
      result.logs.push("Add button not found");
    }
  } catch (e) {
    result.logs.push("Error: " + e.message);
  }
  return result;
})()
