(async () => {
  function findInShadow(root, selector) {
    let el = root.querySelector(selector);
    if (el) return el;
    const all = root.querySelectorAll('*');
    for (const item of all) {
      if (item.shadowRoot) {
        el = findInShadow(item.shadowRoot, selector);
        if (el) return el;
      }
    }
    return null;
  }

  function findByValue(root, val) {
    const inputs = root.querySelectorAll('input, textarea');
    for (const i of inputs) {
      if (i.value === val || i.placeholder === val || i.getAttribute('aria-label') === val) return i;
    }
    const all = root.querySelectorAll('*');
    for (const item of all) {
      if (item.shadowRoot) {
        const found = findByValue(item.shadowRoot, val);
        if (found) return found;
      }
    }
    return null;
  }

  const results = {};

  const titleInput = findByValue(document, "Hugo Essentials™ Office Dress") || findByValue(document, "Hugo Essentials™ 办公连衣裙") || document.querySelector('input[name="title"]');
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Office Lady Temperament Dress";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.title = true;
  }

  const priceInput = document.querySelector('input[name="price"]') || findInShadow(document, 'input[aria-label="价格 $"]') || findInShadow(document, 'input[aria-label="Price"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.price = true;
  }

  const invInput = findInShadow(document, 'input[aria-label="可用"]') || findInShadow(document, 'input[aria-label="Available"]');
  if (invInput) {
    invInput.value = "100";
    invInput.dispatchEvent(new Event('input', { bubbles: true }));
    invInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.inventory = true;
  }

  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
  if (saveBtn) {
    saveBtn.click();
    results.save = true;
  }

  return { __result: results };
})()
