(async () => {
  const result = {
    titleFound: false,
    priceFound: false,
    inventoryFound: false,
    addFromUrlFound: false,
    debug: []
  };

  // Find Title input
  // Shopify titles usually have [name="title"] or are the first input/textarea
  const titleInput = document.querySelector('input[name="title"], #product-title, .Polaris-TextField__Input[id^="title"]');
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Office Lady Temperament Dress";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.titleFound = true;
  } else {
    // Try by placeholder or label
    const allInputs = Array.from(document.querySelectorAll('input, textarea'));
    const tInput = allInputs.find(i => i.placeholder?.includes('Title') || i.getAttribute('aria-label')?.includes('Title') || i.name === 'title');
    if (tInput) {
      tInput.value = "Hugo Essentials™ Office Lady Temperament Dress";
      tInput.dispatchEvent(new Event('input', { bubbles: true }));
      result.titleFound = true;
    }
  }

  // Find Price input
  const priceInput = document.querySelector('input[name="price"], #product-price, input[aria-label="Price"], input[aria-label="价格 $"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.priceFound = true;
  }

  // Find Inventory input
  // Inventory is often in a table, we saw button "0" (ref=e77)
  const invInput = Array.from(document.querySelectorAll('input')).find(i => i.getAttribute('aria-label')?.includes('Available') || i.name?.includes('inventory'));
  if (invInput) {
    invInput.value = "100";
    invInput.dispatchEvent(new Event('input', { bubbles: true }));
    invInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.inventoryFound = true;
  } else {
    // If it's a button that opens a popover
    const invButtons = Array.from(document.querySelectorAll('button')).filter(b => b.innerText === '0' || b.innerText === '0.0');
    if (invButtons.length > 0) {
      // Just click the first one that looks like an inventory cell
      // result.debug.push("Found inventory buttons: " + invButtons.length);
    }
  }

  // Find Add from URL
  const addButtons = Array.from(document.querySelectorAll('button'));
  const addFromUrlBtn = addButtons.find(b => b.innerText.includes('Add from URL') || b.innerText.includes('从 URL 添加'));
  if (addFromUrlBtn) {
    result.addFromUrlFound = true;
    // addFromUrlBtn.click(); // Don't click yet, just check
  }

  return { __result: result };
})()
