(async () => {
  const findInShadows = (root, selector) => {
    let result = root.querySelector(selector);
    if (result) return result;
    const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
    for (let sr of shadowRoots) {
      result = findInShadows(sr, selector);
      if (result) return result;
    }
    return null;
  };

  const findByTextInShadows = (root, text) => {
     if (root.innerText && root.innerText.includes(text)) {
        if (root.tagName === 'INPUT' || root.tagName === 'TEXTAREA' || root.tagName === 'BUTTON') return root;
     }
     const children = Array.from(root.children || []);
     const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
     const nodes = [...children, ...shadowRoots];
     for (let node of nodes) {
        const res = findByTextInShadows(node, text);
        if (res) return res;
     }
     return null;
  };

  const findInputByValue = (root, value) => {
    const inputs = Array.from(root.querySelectorAll('input, textarea'));
    let res = inputs.find(i => i.value && i.value.includes(value));
    if (res) return res;
    const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
    for (let sr of shadowRoots) {
       res = findInputByValue(sr, value);
       if (res) return res;
    }
    return null;
  };

  const result = { logs: [] };

  try {
     const titleInput = findInputByValue(document.body, 'PawPals Elite™');
     if (titleInput) {
        result.logs.push("Found title input: " + titleInput.value);
        if (!titleInput.value.startsWith('Hugo shop™')) {
           titleInput.value = 'Hugo shop™ ' + titleInput.value;
           titleInput.dispatchEvent(new Event('input', { bubbles: true }));
           titleInput.dispatchEvent(new Event('change', { bubbles: true }));
           result.logs.push("Renamed to: " + titleInput.value);
        }
     } else {
        result.logs.push("Title input not found in shadow DOM");
     }

     // Try to find the Inventory "Available" input
     // This is often a number input
     const allInputs = (root) => {
        let res = Array.from(root.querySelectorAll('input, textarea'));
        const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
        for (let sr of shadowRoots) {
           res = res.concat(allInputs(sr));
        }
        return res;
     };

     const inputs = allInputs(document.body);
     const availableInput = inputs.find(i => i.ariaLabel && (i.ariaLabel.includes('Available') || i.ariaLabel.includes('可用的')));
     if (availableInput) {
        availableInput.value = '100';
        availableInput.dispatchEvent(new Event('input', { bubbles: true }));
        availableInput.dispatchEvent(new Event('change', { bubbles: true }));
        result.logs.push("Set inventory to 100");
     } else {
        result.logs.push("Available input not found");
     }

     // Add Media from URL
     // Find the Add button
     const buttons = (root) => {
        let res = Array.from(root.querySelectorAll('button'));
        const shadowRoots = Array.from(root.querySelectorAll('*')).map(el => el.shadowRoot).filter(Boolean);
        for (let sr of shadowRoots) {
           res = res.concat(buttons(sr));
        }
        return res;
     };

     const allBtns = buttons(document.body);
     const addMediaBtn = allBtns.find(b => b.innerText.includes('上传新内容') || b.innerText.includes('Add'));
     if (addMediaBtn) {
        addMediaBtn.click();
        result.logs.push("Clicked Add Media button");
        await new Promise(r => setTimeout(r, 1000));
        const postAddBtns = buttons(document.body);
        const addUrlBtn = postAddBtns.find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL') || b.innerText.includes('通过 URL 添加'));
        if (addUrlBtn) {
           addUrlBtn.click();
           result.logs.push("Clicked Add from URL");
           await new Promise(r => setTimeout(r, 1000));
           const inputsAfter = allInputs(document.body);
           const urlInput = inputsAfter.find(i => i.placeholder && (i.placeholder.includes('http') || i.placeholder.includes('URL')));
           if (urlInput) {
              const mappings = {
                "顺毛刷": "https://cdn-andiswebcontent.azureedge.net/production/images_and_docs/products/40160-self-cleaning-slicker-brush-straight.webp",
                "吸尘器": "https://ae01.alicdn.com/kf/S4ea0d8d344224330aa60b31437a15a53y.jpg?width=800&height=800&hash=1600",
                "甜甜圈": "https://bedsurehome.com/cdn/shop/files/08_c3095d35-6d20-4f2f-a185-d52665467cbe.jpg?v=1758075713&width=1946",
                "水瓶": "https://bluebloodvet.com/wp-content/uploads/2021/12/4-in-1-Portable-Pet-Water-Bottle-2.jpg",
                "智能宠物喂食器": "https://petlibro.com/cdn/shop/files/AF203-_-_-_Compressify.io_e35eee57-17f6-4610-a51d-1f5001a96ad7.png?v=1764926494&width=1500"
              };
              let matchUrl = "";
              for (let key in mappings) {
                if (titleInput && titleInput.value.includes(key)) {
                   matchUrl = mappings[key];
                   break;
                }
              }
              if (matchUrl) {
                 urlInput.value = matchUrl;
                 urlInput.dispatchEvent(new Event('input', { bubbles: true }));
                 urlInput.dispatchEvent(new Event('change', { bubbles: true }));
                 result.logs.push("Entered URL: " + matchUrl);
                 await new Promise(r => setTimeout(r, 500));
                 const postUrlBtns = buttons(document.body);
                 const confirmBtn = postUrlBtns.find(b => b.innerText.includes('添加文件') || b.innerText.includes('Add file'));
                 if (confirmBtn) {
                    confirmBtn.click();
                    result.logs.push("Confirmed media add");
                 }
              }
           }
        }
     }

     // Save
     await new Promise(r => setTimeout(r, 2000));
     const finalBtns = buttons(document.body);
     const saveBtn = finalBtns.find(b => (b.innerText.includes('保存') || b.innerText.includes('Save')) && !b.disabled);
     if (saveBtn) {
        saveBtn.click();
        result.logs.push("Clicked Save");
     }

  } catch (e) {
     result.logs.push("Error: " + e.message);
  }
  return result;
})()
