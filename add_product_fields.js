(async () => {
  const titleEl = document.querySelector('S-INTERNAL-TEXT-FIELD');
  if (titleEl) {
    titleEl.value = "Hugo Essentials™ Minimalist Heavyweight Hoodie";
    titleEl.dispatchEvent(new Event('input', { bubbles: true }));
    titleEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const priceInput = document.getElementById(':r1k:');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const inventoryInput = document.getElementById(':r3g:');
  if (inventoryInput) {
    inventoryInput.value = "100";
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Media
  // Find "Add from URL" button
  // It's usually inside a dropdown from "Add" or "Upload new"
  // Let's try to find it by text.
  const buttons = Array.from(document.querySelectorAll('button'));
  const addFromUrl = buttons.find(b => b.innerText.includes('URL') || b.innerText.includes('从 URL 添加') || b.innerText.includes('添加来自 URL'));
  
  if (addFromUrl) {
    addFromUrl.click();
    // A modal or input should appear.
  }

  return {
    titleFound: !!titleEl,
    priceFound: !!priceInput,
    inventoryFound: !!inventoryInput,
    addFromUrlFound: !!addFromUrl
  };
})()