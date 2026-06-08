(async () => {
  const updates = {
    title: "Hugo Essentials™ Striped Knitted Two Piece Set",
    price: "34.99",
    inventory: "100",
    imageUrl: "https://s.alicdn.com/@sc04/kf/H87e052d665924e8792d41fd7efa512b42.jpg"
  };

  // 1. Title
  const titleInput = document.querySelector('input[name="title"]') || document.querySelector('input[placeholder="Short sleeve t-shirt"]');
  if (titleInput) {
    titleInput.value = updates.title;
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 2. Price
  const priceInput = document.querySelector('input[name="price"]') || document.querySelector('input#price');
  if (priceInput) {
    priceInput.value = updates.price;
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 3. Inventory
  // Find the cell with 0 in the inventory table.
  // The snapshot shows: cell "0" [ref=e78] [nth=3]: button "0" [ref=e79] [nth=3]
  // This is the "On hand" or "Available" column.
  const inventoryButtons = Array.from(document.querySelectorAll('button')).filter(b => b.innerText === '0');
  if (inventoryButtons.length > 0) {
    // Usually the last '0' in the row is the one to edit.
    const lastZero = inventoryButtons[inventoryButtons.length - 1];
    lastZero.click();
    await new Promise(r => setTimeout(r, 500));
    const invInput = document.querySelector('input[type="number"]') || document.querySelector('input[aria-label="Available"]');
    if (invInput) {
      invInput.value = updates.inventory;
      invInput.dispatchEvent(new Event('input', { bubbles: true }));
      invInput.dispatchEvent(new Event('change', { bubbles: true }));
      // Press enter or click done if needed?
      invInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    }
  }

  // 4. Save
  const saveButton = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('保存') || b.innerText.includes('Save'));
  if (saveButton && !saveButton.disabled) {
    saveButton.click();
  }

  return { title: updates.title, saved: !!saveButton };
})();
