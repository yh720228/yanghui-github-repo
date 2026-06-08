(() => {
  const result = {
    urlSet: false,
    addClicked: false,
    priceSet: false,
    invSet: false
  };

  // Find URL input (it should be the active one in the popup)
  const urlInput = document.querySelector('input[placeholder="https://"], .Polaris-TextField__Input');
  if (urlInput) {
    urlInput.value = "https://s.alicdn.com/@sc04/kf/Hca9b2c81888642e79522db63e3d8681bO.jpg";
    urlInput.dispatchEvent(new Event('input', { bubbles: true }));
    urlInput.dispatchEvent(new Event('change', { bubbles: true }));
    result.urlSet = true;

    // Click "Add" button
    const btns = Array.from(document.querySelectorAll('button'));
    const addBtn = btns.find(b => b.innerText.trim() === 'Add' || b.innerText.trim() === '添加' || b.innerText.trim() === '从 URL 添加');
    if (addBtn) {
      addBtn.click();
      result.addClicked = true;
    }
  }

  // Price & Inventory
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

  // Last expression is the return value
  ({ __result: result });
})()
