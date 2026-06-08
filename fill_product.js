(async () => {
  function findElementByText(text, selector = '*') {
    const elements = Array.from(document.querySelectorAll(selector));
    return elements.find(el => el.textContent.trim() === text || (el.placeholder && el.placeholder.trim() === text));
  }

  const results = {};

  // Find Title input - usually the first input after "标题" label or has a specific ID
  const titleInput = document.querySelector('input[name="title"]') || document.querySelector('input[placeholder="短袖T恤"]') || document.querySelector('input#product-title');
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Women's Trendy Two Piece Set";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    results.title = "Filled";
  }

  // Find Price input
  const priceInput = document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    results.price = "Filled";
  }

  // Find Inventory input - "available"
  const inventoryInput = document.querySelector('input[name="inventoryLevels[0]"]');
  if (inventoryInput) {
    inventoryInput.value = "100";
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    results.inventory = "Filled";
  }

  return results;
})()