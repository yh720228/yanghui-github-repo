(async () => {
  const rows = Array.from(document.querySelectorAll('[role="row"]')).slice(1);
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

  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;

  rows.forEach((row, i) => {
    const item = data[i];
    if (!item) return;

    const inputs = Array.from(row.querySelectorAll('input'));
    
    // Title
    const titleInput = inputs.find(input => input.getAttribute('name')?.includes('title') || input.closest('[data-type="title"]') || (input.value && input.value.includes('Hugo')));
    if (titleInput) {
      setter.call(titleInput, item.title);
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Price
    const priceInput = inputs.find(input => input.getAttribute('name')?.includes('price') || (input.value && input.value.includes('.')));
    if (priceInput) {
      setter.call(priceInput, item.price);
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Qty
    const qtyInputs = inputs.filter(input => input.type === 'number');
    qtyInputs.forEach(qi => {
      setter.call(qi, item.qty);
      qi.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });

  setTimeout(() => {
    const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save'));
    if (saveBtn) saveBtn.click();
  }, 1000);

  return 'Update triggered and Save clicked';
})()