(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  // 1. Title
  const titleEl = document.querySelector('s-internal-text-field[placeholder="短袖T恤"]');
  if (titleEl) {
    titleEl.value = 'Hugo Essentials™ Trendy Two Piece Set';
    titleEl.dispatchEvent(new Event('input', { bubbles: true }));
  } else {
    // Fallback: search by placeholder
    const els = Array.from(document.querySelectorAll('*')).filter(el => el.placeholder === '短袖T恤' || el.placeholder === 'Short-sleeved t-shirt');
    if (els[0]) {
      els[0].value = 'Hugo Essentials™ Trendy Two Piece Set';
      els[0].dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  // 2. Price
  const priceInput = document.getElementById(':r1k:');
  if (priceInput) {
    priceInput.value = '39.99';
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 3. Inventory
  const inventoryInput = document.getElementById(':r3g:');
  if (inventoryInput) {
    inventoryInput.value = '100';
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 4. Status -> Active
  const statusButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('草稿') || b.innerText.includes('Draft'));
  if (statusButton) {
    statusButton.click();
    await sleep(1000);
    const activeOption = [...document.querySelectorAll('span, div')].find(el => el.innerText === '活动' || el.innerText === 'Active');
    if (activeOption) activeOption.click();
    await sleep(500);
  }

  // 5. Media - Add from URL
  const addUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL'));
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

  // 6. Save
  const saveButton = [...document.querySelectorAll('button')].find(b => (b.innerText === '节省' || b.innerText === 'Save') && !b.disabled);
  if (saveButton) {
    saveButton.click();
    return "Saved Successfully";
  }

  return "Save button still disabled or not found";
})()
