(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));
  const result = { logs: [] };

  try {
    // 1. Media - Add from URL
    // Look for "从 URL 添加" or "Add from URL"
    const addUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL'));
    if (addUrlButton) {
      addUrlButton.click();
      await sleep(1500);
      const urlInput = document.querySelector('input[placeholder*="http"]');
      if (urlInput) {
        urlInput.value = 'https://s.alicdn.com/@sc04/kf/H0033cb3b43064707acd92e18c44714a2y.jpg';
        urlInput.dispatchEvent(new Event('input', { bubbles: true }));
        await sleep(1000);
        const confirmButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('添加') || b.innerText.includes('Add'));
        if (confirmButton) {
          confirmButton.click();
          result.mediaAdded = true;
          await sleep(2000);
        }
      }
    }

    // 2. Price
    const priceInput = document.querySelector('input[name="price"]') || document.querySelector('input[aria-label*="价格"]') || document.getElementById(':r1k:');
    if (priceInput) {
      priceInput.value = '39.99';
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      priceInput.dispatchEvent(new Event('change', { bubbles: true }));
      result.priceSet = true;
    }

    // 3. Inventory
    const inventoryInput = document.querySelector('input[name="inventoryLevels[0].quantities[0].quantity"]') || document.querySelector('input[aria-label*="库存"]') || document.getElementById(':r3g:');
    if (inventoryInput) {
      inventoryInput.value = '100';
      inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
      inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
      result.inventorySet = true;
    }

    // 4. Save
    const saveButton = [...document.querySelectorAll('button')].find(b => (b.innerText === '节省' || b.innerText === 'Save') && !b.disabled);
    if (saveButton) {
      saveButton.click();
      result.saved = true;
    }

  } catch (e) {
    result.error = e.message;
  }

  return result;
})()
