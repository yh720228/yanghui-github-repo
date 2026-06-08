async function addProduct(product) {
  // Title
  const titleEl = document.querySelector('s-internal-text-field[name="title"]');
  if (titleEl && titleEl.shadowRoot) {
    const input = titleEl.shadowRoot.querySelector('input');
    input.value = product.title;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  
  // Price
  const priceInput = document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.value = product.price;
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
  }
  
  // Inventory
  const invInput = document.querySelector('input[name="inventoryLevels[0]"]');
  if (invInput) {
    invInput.value = '100';
    invInput.dispatchEvent(new Event('input', { bubbles: true }));
    invInput.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
