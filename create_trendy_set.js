(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  // Update Title (already done, but let's be sure)
  const inputs = Array.from(document.querySelectorAll('input'));
  const titleInput = inputs.find(i => i.type === 'text' && !i.name.includes('price') && !i.name.includes('weight') && !i.name.includes('vendor') && !i.name.includes('collections') && !i.name.includes('tags') && !i.name.includes('type') && !i.name.includes('query') && !i.name.includes('sl') && !i.name.includes('tl'));
  if (titleInput) {
    titleInput.value = 'Hugo Essentials™ Trendy Two Piece Set';
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Update Price
  const priceInput = document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.value = '39.99';
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Update Inventory
  const inventoryInput = document.querySelector('input[aria-label="店铺位置及库存数量"]') || document.querySelector('input[type="number"]');
  if (inventoryInput) {
    inventoryInput.value = '100';
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Add Image from URL
  const addFromUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL') || b.innerText.includes('URL'));
  if (addFromUrlButton) {
    addFromUrlButton.click();
    await sleep(2000);
    const urlInput = document.querySelector('input[placeholder*="http"]');
    if (urlInput) {
      urlInput.value = 'https://s.alicdn.com/@sc04/kf/H0033cb3b43064707acd92e18c44714a2y.jpg';
      urlInput.dispatchEvent(new Event('input', { bubbles: true }));
      await sleep(1000);
      const confirmButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('添加') || b.innerText.includes('Add'));
      if (confirmButton) confirmButton.click();
      await sleep(1000);
    }
  }

  // Save
  const saveButton = document.querySelector('button[aria-label="节省"]') || document.querySelector('button[type="submit"]') || [...document.querySelectorAll('button')].find(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
  if (saveButton && !saveButton.disabled) {
    saveButton.click();
  }

  return { title: titleInput?.value, price: priceInput?.value, inventory: inventoryInput?.value };
})()
