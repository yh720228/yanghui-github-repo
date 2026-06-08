(async () => {
  const result = {
    title: false,
    price: false,
    inventory: false,
    media: false,
    save: false,
    debug: []
  };

  // 1. Title
  const titleInput = document.querySelector('input[name="title"], #product-title, .Polaris-TextField__Input[id^="title"], [aria-label="标题"]');
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Office Lady Temperament Dress";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.title = true;
  }

  // 2. Price
  const priceInput = document.querySelector('input[name="price"], #product-price, [aria-label="Price"], [aria-label="价格 $"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.price = true;
  }

  // 3. Inventory
  const invInput = document.querySelector('input[aria-label="可用"], input[name^="inventory"]');
  if (invInput) {
    invInput.value = "100";
    invInput.dispatchEvent(new Event('input', { bubbles: true }));
    invInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.inventory = true;
  }

  // 4. Media - this one is tricky, usually involves clicking "Add from URL"
  // We'll return the status and handle the click separately if needed,
  // but let's see if we can trigger the "Add from URL" dialog.
  const addFromUrlBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Add from URL') || b.innerText.includes('从 URL 添加'));
  if (addFromUrlBtn) {
    result.media = "button found";
  }

  return { __result: result };
})()
