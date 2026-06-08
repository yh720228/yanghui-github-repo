(async () => {
  const updates = {
    title: "Hugo Essentials™ Striped Knitted Two Piece Set",
    price: "34.99",
    inventory: "100",
    imageUrl: "https://s.alicdn.com/@sc04/kf/H87e052d665924e8792d41fd7efa512b42.jpg"
  };

  // 1. Title
  const titleField = document.querySelector('[name="title"]');
  if (titleField) {
    titleField.value = updates.title;
    titleField.dispatchEvent(new Event('input', { bubbles: true }));
    titleField.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 2. Price
  const priceField = document.querySelector('[name="price"]');
  if (priceField) {
    priceField.value = updates.price;
    priceField.dispatchEvent(new Event('input', { bubbles: true }));
    priceField.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 3. Inventory
  // Find the button with '0' in the inventory section.
  const inventoryButtons = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.trim() === '0');
  if (inventoryButtons.length > 0) {
    // Usually the one to edit is the one under 'Available'.
    inventoryButtons[inventoryButtons.length - 1].click();
    await new Promise(r => setTimeout(r, 500));
    const invInput = document.querySelector('input[type="number"]') || document.querySelector('input[aria-label="Available"]');
    if (invInput) {
      invInput.value = updates.inventory;
      invInput.dispatchEvent(new Event('input', { bubbles: true }));
      invInput.dispatchEvent(new Event('change', { bubbles: true }));
      // Press enter or click a 'Done' button.
      invInput.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    }
  }

  // 4. Image via URL
  // This is the hardest part. Let's try to find the "Add from URL" option.
  // Usually, you click a button with text "Add" or "上传" and select "Add from URL".
  // Looking at the snapshot: button "上传新内容" [ref=e52]
  // Let's click it.
  const addButtons = Array.from(document.querySelectorAll('button')).filter(b => b.innerText.includes('上传') || b.innerText.includes('Add'));
  for (const btn of addButtons) {
      // Find the one that's likely the media add button.
      if (btn.innerText.includes('内容') || btn.innerText.includes('Media')) {
          btn.click();
          await new Promise(r => setTimeout(r, 500));
          const urlOption = Array.from(document.querySelectorAll('button, span, div')).find(el => el.innerText.includes('URL'));
          if (urlOption) {
              urlOption.click();
              await new Promise(r => setTimeout(r, 500));
              const urlInput = document.querySelector('input[placeholder*="http"]');
              if (urlInput) {
                  urlInput.value = updates.imageUrl;
                  urlInput.dispatchEvent(new Event('input', { bubbles: true }));
                  urlInput.dispatchEvent(new Event('change', { bubbles: true }));
                  // Click "Add" or press enter.
                  const addUrlBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('添加') || b.innerText.includes('Add'));
                  if (addUrlBtn) addUrlBtn.click();
              }
          }
          break;
      }
  }

  // 5. Save
  const saveButton = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('保存') || b.innerText.includes('Save'));
  if (saveButton && !saveButton.disabled) {
    saveButton.click();
  }

  return { title: updates.title, saved: !!saveButton };
})();
