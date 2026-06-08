(async () => {
  const data = [
    { title: "Hugo Essentials™ Striped Knitted Two Piece Set", price: "34.99", qty: "100" },
    { title: "Hugo Essentials™ Office Lady Temperament Dress", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Custom Blank Tracksuit", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Women's Half Zip Hoodie Set", price: "49.99", qty: "100" },
    { title: "Hugo Essentials™ Unisex Heavyweight Hoodie", price: "44.99", qty: "100" },
    { title: "Hugo Essentials™ Women's Trendy Two Piece Set", price: "39.99", qty: "100" },
    { title: "Hugo Essentials™ Streetwear Oversized T-Shirt", price: "24.99", qty: "100" },
    { title: "Hugo Essentials™ Minimalist Heavyweight Hoodie", price: "39.99", qty: "100" }
  ];

  const rows = Array.from(document.querySelectorAll('[role="row"]')).slice(1);
  const results = [];

  for (let i = 0; i < Math.min(rows.length, data.length); i++) {
    const row = rows[i];
    const target = data[i];

    const titleCell = row.querySelector('[data-type="title"]') || row.children[0];
    const statusCell = row.querySelector('[data-type="status"]') || row.children[1];
    const priceCell = Array.from(row.children).find(c => c.innerText.includes('.') || c.querySelector('input[aria-label*="基价"]'));
    const qtyCell = Array.from(row.children).find(c => c.querySelector('input[type="number"]') || c.querySelector('[role="spinbutton"]'));

    const titleInput = row.querySelector('input[aria-label*="标题"], [role="textbox"][aria-label*="标题"]');
    const priceInput = row.querySelector('input[aria-label*="基价"], [role="textbox"][aria-label*="基价"]');
    const qtyInputs = Array.from(row.querySelectorAll('input[type="number"], [role="spinbutton"]'));

    if (titleInput) {
      titleInput.focus();
      titleInput.value = target.title;
      titleInput.textContent = target.title; // for some custom components
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
      titleInput.blur();
    }

    if (priceInput) {
      priceInput.focus();
      priceInput.value = target.price;
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      priceInput.dispatchEvent(new Event('change', { bubbles: true }));
      priceInput.blur();
    }

    qtyInputs.forEach(input => {
      input.focus();
      input.value = target.qty;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      input.blur();
    });

    results.push(`Row ${i+1}: ${target.title}`);
  }

  return results;
})()