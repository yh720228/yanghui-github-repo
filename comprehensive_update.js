(async () => {
  const results = { steps: [] };
  
  // 1. Update Title
  const titleInput = document.querySelector('input[name="title"]');
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Minimalist Heavyweight Hoodie";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.steps.push("Updated title");
  }

  // 2. Update Price
  const priceInput = document.querySelector('input[placeholder="0.00"]') || document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    results.steps.push("Updated price");
  }

  // 3. Add Image from URL
  // First, find the "Add from URL" button. It's often in a dropdown.
  // In the latest Shopify, it's under the "Add" button's dropdown in Media section.
  const addMediaButton = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add') || b.textContent.includes('添加'));
  if (addMediaButton) {
     // If there's a specific "Add from URL" button, click it.
     const addFromUrlButton = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add from URL') || b.textContent.includes('从 URL 添加'));
     if (addFromUrlButton) {
        addFromUrlButton.click();
        results.steps.push("Clicked Add from URL");
        // Wait for input and fill URL
        await new Promise(r => setTimeout(r, 1000));
        const urlInput = document.querySelector('input[type="url"]') || document.querySelector('input[placeholder*="http"]');
        if (urlInput) {
           urlInput.value = "https://s.alicdn.com/@sc04/kf/H444292baeeae48af8d985751e9f312b49.png";
           urlInput.dispatchEvent(new Event('input', { bubbles: true }));
           const confirmBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Add') || b.textContent.includes('添加'));
           if (confirmBtn) confirmBtn.click();
           results.steps.push("Added image URL");
        }
     } else {
        // Try clicking the dropdown first
        addMediaButton.click();
        results.steps.push("Clicked Add button to find dropdown");
     }
  }

  // 4. Save
  const saveButton = Array.from(document.querySelectorAll('button')).find(b => (b.textContent.includes('Save') || b.textContent.includes('保存') || b.textContent.includes('节省')) && !b.disabled);
  if (saveButton) {
    saveButton.click();
    results.steps.push("Clicked Save");
  }

  return results;
})()
