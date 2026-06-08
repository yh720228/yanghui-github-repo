(async () => {
  const result = { __debug: [], __result: {} };
  
  try {
    // 1. Title
    const titleInput = document.querySelector('input[placeholder="Short sleeve t-shirt"]') || 
                       document.querySelector('input[name="title"]') ||
                       Array.from(document.querySelectorAll('input')).find(i => i.value.includes('Hugo Essentials'));
    if (titleInput) {
      titleInput.value = "Hugo Essentials™ Striped Knitted Two Piece Set";
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
      result.__debug.push("Title set");
    } else {
      result.__debug.push("Title input not found");
    }

    // 2. Price
    const priceInput = document.querySelector('input[name="price"]');
    if (priceInput) {
      priceInput.value = "34.99";
      priceInput.dispatchEvent(new Event('input', { bubbles: true }));
      priceInput.dispatchEvent(new Event('change', { bubbles: true }));
      result.__debug.push("Price set");
    } else {
      result.__debug.push("Price input not found");
    }

    // 3. Status
    // Status is often a dropdown or a button. In the snapshot it's ref=e93.
    // Let's assume it's already Active if it says "积极的".

    // 4. Inventory
    const inventoryInputs = Array.from(document.querySelectorAll('input')).filter(i => i.getAttribute('aria-label') === 'Available' || i.placeholder === '0');
    if (inventoryInputs.length > 0) {
      inventoryInputs[0].value = "100";
      inventoryInputs[0].dispatchEvent(new Event('input', { bubbles: true }));
      inventoryInputs[0].dispatchEvent(new Event('change', { bubbles: true }));
      result.__debug.push("Inventory set");
    } else {
      result.__debug.push("Inventory input not found via simple selector");
    }

    // 5. Media
    // We'll check if any image exists.
    const mediaCount = document.querySelectorAll('img[src*="cdn.shopify.com"]').length;
    result.__result.mediaCount = mediaCount;

    return result;
  } catch (e) {
    return { error: e.message, stack: e.stack };
  }
})()