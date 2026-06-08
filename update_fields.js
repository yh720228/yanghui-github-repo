(async () => {
  const result = {};
  
  // Title
  const titleInput = document.querySelector('input[placeholder="Short and memorable"]') || 
                     document.querySelector('input[name="title"]') ||
                     document.querySelector('textarea[name="title"]') ||
                     [...document.querySelectorAll('input')].find(i => i.value && i.value.includes('Hugo Essentials™')) ||
                     [...document.querySelectorAll('input')].find(i => {
                        const label = document.querySelector(`label[for="${i.id}"]`);
                        return label && (label.innerText.includes('标题') || label.innerText.includes('Title'));
                     });
  
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Minimalist Heavyweight Hoodie";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.titleUpdated = true;
  } else {
    result.titleUpdated = false;
  }

  // Price
  const priceInput = document.querySelector('input[id^="price-field-"]') ||
                     document.querySelector('input[name="price"]') ||
                     [...document.querySelectorAll('input')].find(i => {
                        const label = document.querySelector(`label[for="${i.id}"]`);
                        return label && (label.innerText.includes('价格') || label.innerText.includes('Price'));
                     });
  
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.priceUpdated = true;
  } else {
    result.priceUpdated = false;
  }

  // Inventory
  // Find the 'Available' input.
  const availableInput = [...document.querySelectorAll('input')].find(i => {
    const label = document.querySelector(`label[for="${i.id}"]`);
    return label && (label.innerText.includes('Available') || label.innerText.includes('可用'));
  });
  
  if (availableInput) {
    availableInput.value = "100";
    availableInput.dispatchEvent(new Event('input', { bubbles: true }));
    availableInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.inventoryUpdated = true;
  } else {
    // If not found, maybe it's in a table cell.
    const cells = Array.from(document.querySelectorAll('td, div'));
    const availCell = cells.find(c => c.innerText === '0' || c.innerText === '0.0');
    // This is risky.
  }

  return result;
})()