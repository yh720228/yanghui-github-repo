(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));
  const result = { logs: [] };

  const product = {
    title: 'Hugo Essentials™ Unisex Hoodie',
    price: '44.99',
    inventory: '100',
    imageUrl: 'https://s.alicdn.com/@sc04/kf/H3e04d0e6fcf14b70b4a00d21f7c75ee4w.jpg',
    description: "The Hugo Essentials™ Unisex Hoodie is a wardrobe staple, offering a versatile and comfortable design for everyone. Perfect for layering or wearing on its own."
  };

  try {
    // 1. Title
    const titleEl = document.querySelector('s-internal-text-field[placeholder="短袖T恤"]') || 
                    document.querySelector('s-internal-text-field[placeholder="Short-sleeved t-shirt"]');
    if (titleEl) {
      titleEl.value = product.title;
      titleEl.dispatchEvent(new Event('input', { bubbles: true }));
      result.titleSet = true;
    } else {
      const allTextInputs = Array.from(document.querySelectorAll('input[type="text"], input:not([type])'));
      const maybeTitle = allTextInputs.find(i => i.placeholder && (i.placeholder.includes('t-shirt') || i.placeholder.includes('短袖')));
      if (maybeTitle) {
        maybeTitle.value = product.title;
        maybeTitle.dispatchEvent(new Event('input', { bubbles: true }));
        result.titleSet = true;
      }
    }

    // 2. Description
    const textarea = document.querySelector('textarea[name="descriptionHtml"]') || document.querySelector('textarea[id*="description"]');
    if (textarea) {
      textarea.value = product.description;
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
      result.descriptionSet = true;
    }

    // 3. Price
    const priceInput = document.querySelector('input[name="price"]') || document.querySelector('input[aria-label*="价格"]') || document.querySelector('input[placeholder="0.00"]');
    if (priceInput) {
      priceInput.value = product.price;
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      priceInput.dispatchEvent(new Event('change', { bubbles: true }));
      result.priceSet = true;
    }

    // 4. Inventory
    const inventoryInput = document.querySelector('input[name="inventoryLevels[0].quantities[0].quantity"]') || document.querySelector('input[aria-label*="库存"]') || document.querySelector('input[type="number"][step="1"]');
    if (inventoryInput) {
      inventoryInput.value = product.inventory;
      inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
      inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
      result.inventorySet = true;
    }

    // 5. Status -> Active
    const statusButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('草稿') || b.innerText.includes('Draft'));
    if (statusButton) {
      statusButton.click();
      await sleep(1000);
      const activeOption = [...document.querySelectorAll('span, div')].find(el => el.innerText === '活动' || el.innerText === 'Active');
      if (activeOption) {
        activeOption.click();
        result.statusSet = true;
      }
      await sleep(500);
    }

    // 6. Media - Add from URL
    const addUrlButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('从 URL 添加') || b.innerText.includes('Add from URL'));
    if (addUrlButton) {
      addUrlButton.click();
      await sleep(1500);
      const urlInput = document.querySelector('input[placeholder*="http"]');
      if (urlInput) {
        urlInput.value = product.imageUrl;
        urlInput.dispatchEvent(new Event('input', { bubbles: true }));
        await sleep(1000);
        const confirmButton = [...document.querySelectorAll('button')].find(b => b.innerText.includes('添加') || b.innerText.includes('Add'));
        if (confirmButton) {
          confirmButton.click();
          result.mediaAdded = true;
          await sleep(2000);
        }
      }
    }

    // 7. Save
    await sleep(1000);
    const saveButton = [...document.querySelectorAll('button')].find(b => (b.innerText === '节省' || b.innerText === 'Save') && !b.disabled);
    if (saveButton) {
      saveButton.click();
      result.saved = true;
    }

  } catch (e) {
    result.error = e.message;
  }

  return result;
})()
