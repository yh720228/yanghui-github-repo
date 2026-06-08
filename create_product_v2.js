(async () => {
  const result = { logs: [] };
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  try {
    const inputs = Array.from(document.querySelectorAll('input'));
    result.totalInputs = inputs.length;

    // Find Title
    const titleInput = inputs.find(i => (i.getAttribute('aria-label') || '').includes('标题') || (i.getAttribute('placeholder') || '').includes('Short-sleeved t-shirt'));
    if (titleInput) {
      titleInput.value = 'Hugo Essentials™ Trendy Two Piece Set';
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      result.titleSet = true;
    } else {
      result.titleSet = false;
      result.inputLabels = inputs.map(i => i.getAttribute('aria-label'));
    }

    // Find Price
    const priceInput = inputs.find(i => (i.getAttribute('aria-label') || '').includes('价格'));
    if (priceInput) {
      priceInput.value = '39.99';
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      result.priceSet = true;
    }

    // Find Inventory
    const inventoryInput = inputs.find(i => (i.getAttribute('aria-label') || '').includes('库存'));
    if (inventoryInput) {
      inventoryInput.value = '100';
      inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
      result.inventorySet = true;
    }

    // Media
    const addFromUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL'));
    if (addFromUrlButton) {
      result.mediaButton = true;
      addFromUrlButton.click();
      await sleep(1000);
      const urlInput = document.querySelector('input[placeholder*="http"]');
      if (urlInput) {
        urlInput.value = 'https://s.alicdn.com/@sc04/kf/H0033cb3b43064707acd92e18c44714a2y.jpg';
        urlInput.dispatchEvent(new Event('input', { bubbles: true }));
        await sleep(500);
        const confirmButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('添加') || b.innerText.includes('Add'));
        if (confirmButton) confirmButton.click();
      }
    }

    // Save
    const saveButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
    if (saveButton && !saveButton.disabled) {
      saveButton.click();
      result.saved = true;
    }

  } catch (e) {
    result.error = e.message;
  }

  return result;
})()
