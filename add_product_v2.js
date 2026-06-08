(async () => {
  const result = {};

  // Find all buttons and search for "URL"
  const allButtons = Array.from(document.querySelectorAll('button'));
  const urlButton = allButtons.find(b => b.innerText.includes('URL') || b.innerText.includes('从 URL 添加') || b.innerText.includes('添加来自 URL'));
  
  if (urlButton) {
    urlButton.click();
    result.urlButtonClicked = true;
  } else {
    // Search in shadow roots
    const findInShadow = (root) => {
      const buttons = Array.from(root.querySelectorAll('button'));
      const found = buttons.find(b => b.innerText.includes('URL') || b.innerText.includes('从 URL 添加') || b.innerText.includes('添加来自 URL'));
      if (found) return found;
      
      const children = Array.from(root.querySelectorAll('*'));
      for (const child of children) {
        if (child.shadowRoot) {
          const res = findInShadow(child.shadowRoot);
          if (res) return res;
        }
      }
      return null;
    };
    
    const found = findInShadow(document);
    if (found) {
      found.click();
      result.urlButtonClickedShadow = true;
    }
  }

  // Set Title
  const titleEl = document.querySelector('S-INTERNAL-TEXT-FIELD');
  if (titleEl) {
    titleEl.value = "Hugo Essentials™ Minimalist Heavyweight Hoodie";
    titleEl.dispatchEvent(new Event('input', { bubbles: true }));
    titleEl.dispatchEvent(new Event('change', { bubbles: true }));
    result.titleSet = true;
  }

  // Set Price
  const priceInput = document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.priceSet = true;
  }

  // Set Inventory
  const inventoryInput = document.querySelector('input[name="inventoryLevels[0]"]');
  if (inventoryInput) {
    inventoryInput.value = "100";
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.inventorySet = true;
  }

  return result;
})()