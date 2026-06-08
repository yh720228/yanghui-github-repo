(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  const titleInput = document.getElementById(':r1g:');
  if (titleInput) {
    titleInput.value = 'Hugo Essentials™ Trendy Two Piece Set';
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const priceInput = document.getElementById(':r1k:');
  if (priceInput) {
    priceInput.value = '39.99';
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const inventoryInput = document.getElementById(':r3g:');
  if (inventoryInput) {
    inventoryInput.value = '100';
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Media
  const addFromUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL'));
  if (addFromUrlButton) {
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

  // Wait for React to pick up changes
  await sleep(1000);

  // Save
  const saveButton = [...document.querySelectorAll('button')].find(b => (b.innerText === '节省' || b.innerText === 'Save') && !b.disabled);
  if (saveButton) {
    saveButton.click();
    return "Saved Successfully";
  }

  return "Save button still disabled or not found";
})()
