(async () => {
  const results = {};
  
  // 1. Update Title
  const titleInput = document.querySelector('input[name="title"]');
  if (titleInput) {
    titleInput.focus();
    titleInput.value = "";
    titleInput.value = "Hugo Essentials™ Minimalist Heavyweight Hoodie";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.title = titleInput.value;
  }

  // 2. Update Price
  const priceInput = document.querySelector('input[placeholder="0.00"]') || document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.focus();
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.price = priceInput.value;
  }

  // 3. Save
  const saveButton = Array.from(document.querySelectorAll('button')).find(b => (b.textContent.includes('Save') || b.textContent.includes('保存') || b.textContent.includes('节省')) && !b.disabled);
  if (saveButton) {
    saveButton.click();
    results.clickedSave = true;
  }

  return results;
})()
