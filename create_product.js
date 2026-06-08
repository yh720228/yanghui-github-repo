(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  function findTitleInput() {
    // Shopify title input usually has placeholder 'Short-sleeved t-shirt' or similar
    // Or it's the first text input in the main content area
    const inputs = Array.from(document.querySelectorAll('input[type="text"], input:not([type])'));
    return inputs.find(i => {
      const label = i.getAttribute('aria-label') || '';
      const placeholder = i.getAttribute('placeholder') || '';
      const name = i.getAttribute('name') || '';
      return label.includes('标题') || label.toLowerCase().includes('title') || 
             placeholder.includes('t-shirt') || name === 'title';
    });
  }

  const titleInput = findTitleInput();
  if (titleInput) {
    titleInput.value = 'Hugo Essentials™ Trendy Two Piece Set';
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const priceInput = document.querySelector('input[name="price"]') || document.querySelector('input[aria-label*="价格"]') || document.querySelector('input[placeholder="0.00"]');
  if (priceInput) {
    priceInput.value = '39.99';
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
  }

  const inventoryInput = document.querySelector('input[aria-label*="库存"]') || document.querySelector('input[type="number"][step="1"]');
  if (inventoryInput) {
    inventoryInput.value = '100';
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Find "Add from URL" - it's often inside a "..." button or similar
  // Or just look for any button with "URL" in it
  let addUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('URL'));
  if (!addUrlButton) {
    // Try clicking the "..." or dropdown if it exists
    const moreActions = [...document.querySelectorAll('button')].find(b => b.getAttribute('aria-label')?.includes('More actions') || b.innerText === '...');
    if (moreActions) {
      moreActions.click();
      await sleep(1000);
      addUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('URL'));
    }
  }

  if (addUrlButton) {
    addUrlButton.click();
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
  const saveButtons = [...document.querySelectorAll('button')].filter(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
  const saveButton = saveButtons.find(b => !b.disabled);
  if (saveButton) {
    saveButton.click();
    return "Saved";
  }

  return { 
    titleFound: !!titleInput, 
    priceFound: !!priceInput, 
    inventoryFound: !!inventoryInput, 
    addUrlButtonFound: !!addUrlButton 
  };
})()
