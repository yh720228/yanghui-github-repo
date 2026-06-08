(async () => {
  function findDeep(root, fn) {
    const el = fn(root);
    if (el) return el;
    const all = root.querySelectorAll('*');
    for (const item of all) {
      if (item.shadowRoot) {
        const found = findDeep(item.shadowRoot, fn);
        if (found) return found;
      }
    }
    return null;
  }

  const results = {
    title: false,
    price: false,
    inventory: false,
    media: false,
    save: false
  };

  // 1. Title
  const titleInput = findDeep(document, (r) => r.querySelector('input[name="title"], #P0-0'));
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Women's Trendy Two Piece Set";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.title = true;
  }

  // 2. Price
  const priceInput = findDeep(document, (r) => r.querySelector('input[name="price"], #\\:r1k\\:'));
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.price = true;
  }

  // 3. Inventory - find input with aria-label="可用" or "Available"
  const invInput = findDeep(document, (r) => r.querySelector('input[aria-label="可用"], input[aria-label="Available"]'));
  if (invInput) {
    invInput.value = "100";
    invInput.dispatchEvent(new Event('input', { bubbles: true }));
    invInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.inventory = true;
  }

  // 4. Save
  const saveBtn = findDeep(document, (r) => {
    return Array.from(r.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
  });
  if (saveBtn) {
    saveBtn.click();
    results.save = true;
  }

  return { __result: results };
})()
