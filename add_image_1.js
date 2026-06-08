(async () => {
  const result = { success: false, step: "", logs: [] };
  const imageUrl = "https://petlibro.com/cdn/shop/files/AF203-_-_-_Compressify.io_e35eee57-17f6-4610-a51d-1f5001a96ad7.png?v=1764926494&width=1500";

  function findElement(selector, text) {
    const elements = Array.from(document.querySelectorAll(selector));
    return elements.find(el => el.innerText && el.innerText.includes(text));
  }

  function findInShadows(root, selector, text) {
    let el = Array.from(root.querySelectorAll(selector)).find(e => !text || (e.innerText && e.innerText.includes(text)));
    if (el) return el;
    const shadows = Array.from(root.querySelectorAll('*')).map(e => e.shadowRoot).filter(Boolean);
    for (let s of shadows) {
      el = findInShadows(s, selector, text);
      if (el) return el;
    }
    return null;
  }

  try {
    // 1. Click "Add" button dropdown
    const addBtn = findInShadows(document, 'button', '上传新内容') || findInShadows(document, 'button', 'Add');
    if (!addBtn) throw new Error("Add button not found");
    addBtn.click();
    result.logs.push("Clicked Add button");
    await new Promise(r => setTimeout(r, 1000));

    // 2. Click "Add from URL"
    const urlBtn = findInShadows(document, 'button', '从 URL 添加') || findInShadows(document, 'button', 'Add from URL') || findInShadows(document, 'span', '通过 URL 添加');
    if (!urlBtn) throw new Error("Add from URL button not found");
    urlBtn.click();
    result.logs.push("Clicked Add from URL");
    await new Promise(r => setTimeout(r, 1000));

    // 3. Enter URL
    const urlInput = findInShadows(document, 'input[type="url"]') || findInShadows(document, 'input[placeholder*="http"]');
    if (!urlInput) throw new Error("URL input not found");
    urlInput.value = imageUrl;
    urlInput.dispatchEvent(new Event('input', { bubbles: true }));
    urlInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.logs.push("Entered URL");
    await new Promise(r => setTimeout(r, 500));

    // 4. Click Confirm
    const confirmBtn = findInShadows(document, 'button', '添加文件') || findInShadows(document, 'button', 'Add file');
    if (!confirmBtn) throw new Error("Confirm button not found");
    confirmBtn.click();
    result.logs.push("Confirmed media");
    await new Promise(r => setTimeout(r, 2000));

    // 5. Click Save
    const saveBtn = findInShadows(document, 'button', '保存') || findInShadows(document, 'button', 'Save');
    if (saveBtn && !saveBtn.disabled) {
      saveBtn.click();
      result.logs.push("Clicked Save");
      result.success = true;
    } else {
      result.logs.push("Save button disabled or not found");
    }

  } catch (e) {
    result.logs.push("Error: " + e.message);
  }
  return result;
})()
