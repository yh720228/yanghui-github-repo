(async () => {
  const rows = Array.from(document.querySelectorAll('div[role="row"]')).slice(1); // skip header
  const data = [
    { title: "Hugo Essentials™ Minimalist Heavyweight Hoodie", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Streetwear Oversized T-Shirt", price: "24.99", qty: "100" },
    { title: "Hugo Essentials™ Women's Trendy Two Piece Set", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Unisex Heavyweight Hoodie", price: "44.99", qty: "100" },
    { title: "Hugo Essentials™ Women's Half Zip Hoodie Set", price: "49.99", qty: "100" },
    { title: "Hugo Essentials™ Custom Blank Tracksuit", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Office Lady Temperament Dress", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Striped Knitted Two Piece Set", price: "34.99", qty: "100" }
  ];

  const results = [];

  for (let i = 0; i < Math.min(rows.length, data.length); i++) {
    const row = rows[i];
    const target = data[i];

    // Find inputs in the row
    const titleInput = row.querySelector('input[aria-label="产品标题"], input[aria-label="Product Title"], input[name="title"]');
    const priceInput = row.querySelector('input[aria-label="基价"], input[aria-label="Base Price"], input[name="price"]');
    // For quantity, Shopify uses a spinbutton or similar
    const qtyInputs = Array.from(row.querySelectorAll('input[type="number"], input[aria-label*="数量"], input[aria-label*="Quantity"]'));
    
    if (titleInput) {
      titleInput.value = target.title;
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
      titleInput.dispatchEvent(new Event('blur', { bubbles: true }));
    }

    if (priceInput) {
      priceInput.value = target.price;
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      priceInput.dispatchEvent(new Event('change', { bubbles: true }));
      priceInput.dispatchEvent(new Event('blur', { bubbles: true }));
    }

    qtyInputs.forEach(input => {
      input.value = target.qty;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.dispatchEvent(new Event('blur', { bubbles: true }));
    });

    results.push(`Updated row ${i+1} to ${target.title}`);
  }

  return results;
})()