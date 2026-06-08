(async () => {
  const result = {
    urlSet: false,
    addClicked: false,
    priceSet: false,
    invSet: false,
    debug: []
  };

  // 1. Media URL
  const inputs = Array.from(document.querySelectorAll('input'));
  // The URL input usually has a specific class or follows a certain label
  // Let's try to find it by common Shopify patterns
  const urlInput = inputs.find(i => i.placeholder?.toLowerCase().includes('http') || i.ariaLabel?.toLowerCase().includes('url') || i.classList.contains('Polaris-TextField__Input'));
  // Wait, if it's the only one without a name/label in the popup, it might be it.
  if (urlInput) {
    urlInput.value = "https://s.alicdn.com/@sc04/kf/Hca9b2c81888642e79522db63e3d8681bO.jpg";
    urlInput.dispatchEvent(new Event('input', { bubbles: true }));
    urlInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.urlSet = true;

    // Click "Add" button in the same context
    const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.trim() === 'Add' || b.innerText.trim() === '添加');
    if (addBtn) {
      addBtn.click();
      result.addClicked = true;
    }
  }

  // 2. Price & Inventory (to be absolutely sure)
  const priceInput = document.querySelector('input[name="price"], [aria-label="价格 $"]');
  if (priceInput) {
    priceInput.value = "39.99";
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.priceSet = true;
  }

  const invInput = document.querySelector('input[aria-label="可用"], [aria-label="Available"]');
  if (invInput) {
    invInput.value = "100";
    invInput.dispatchEvent(new Event('input', { bubbles: true }));
    invInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.invSet = true;
  }

  return { __result: result };
})()
