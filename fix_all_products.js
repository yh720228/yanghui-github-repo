(async () => {
  const data = [
    { title: "Hugo Essentials™ Striped Knitted Two Piece Set", price: "34.99", qty: "100" },
    { title: "Hugo Essentials™ Office Lady Temperament Dress", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Custom Blank Tracksuit", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Women's Half Zip Hoodie Set", price: "49.99", qty: "100" },
    { title: "Hugo Essentials™ Unisex Heavyweight Hoodie", price: "44.99", qty: "100" },
    { title: "Hugo Essentials™ Women's Trendy Two Piece Set", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Archive - Duplicate", price: "0.00", qty: "0" },
    { title: "Hugo Essentials™ Streetwear Oversized T-Shirt", price: "24.99", qty: "100" },
    { title: "Hugo Essentials™ Minimalist Heavyweight Hoodie", price: "39.99", qty: "100" }
  ];

  const rows = Array.from(document.querySelectorAll('[role="row"]')).slice(1);
  const results = [];

  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;

  for (let i = 0; i < Math.min(rows.length, data.length); i++) {
    const row = rows[i];
    const item = data[i];

    const titleInput = row.querySelector('input[aria-label*="标题"], input[aria-label*="Title"], input[name*="title"]');
    const priceInput = row.querySelector('input[aria-label*="基价"], input[aria-label*="Price"], input[name*="price"]');
    const qtyInputs = Array.from(row.querySelectorAll('input[type="number"], [role="spinbutton"] input'));

    if (titleInput) {
      setter.call(titleInput, item.title);
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    if (priceInput) {
      setter.call(priceInput, item.price);
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    }

    qtyInputs.forEach(input => {
      setter.call(input, item.qty);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });

    results.push(`Updated row ${i+1}`);
  }

  // Click Save
  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
  if (saveBtn) {
    saveBtn.click();
    results.push('Clicked Save');
  }

  return results;
})()