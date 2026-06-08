(async () => {
  const sleep = ms => new Promise(res => setTimeout(res, ms));

  const product = {
    title: 'Hugo Essentials™ Trendy Two Piece Set',
    price: '39.99',
    inventory: '100',
    imageUrl: 'https://s.alicdn.com/@sc04/kf/H0033cb3b43064707acd92e18c44714a2y.jpg',
    description: "Turn heads with the Hugo Essentials™ Women's Trendy Two Piece Set — a perfectly coordinated look that blends fashion-forward style with everyday comfort."
  };

  // 1. Title - Look for the input near the "标题" text
  const labels = Array.from(document.querySelectorAll('label, span, div')).filter(el => el.innerText === '标题' || el.innerText === 'Title');
  let titleInput = null;
  for (const label of labels) {
    const parent = label.closest('.Polaris-Labelled__LabelWrapper')?.parentElement || label.parentElement;
    titleInput = parent.querySelector('input');
    if (titleInput) break;
  }
  if (!titleInput) {
    // Fallback: first text input that isn't search or hidden
    titleInput = document.querySelector('input[type="text"]:not([id*="Search"]):not([placeholder*="搜索"])');
  }

  if (titleInput) {
    titleInput.value = product.title;
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    titleInput.dispatchEvent(new Event('blur', { bubbles: true }));
  }

  // 2. Description - Tinymce or similar
  const iframe = document.querySelector('iframe[id*="description"]');
  if (iframe) {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    if (doc.body) {
      doc.body.innerHTML = product.description;
    }
  } else {
    const textarea = document.querySelector('textarea[name="descriptionHtml"]');
    if (textarea) {
      textarea.value = product.description;
      textarea.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  // 3. Price
  const priceInput = document.querySelector('input[name="price"]');
  if (priceInput) {
    priceInput.value = product.price;
    priceInput.dispatchEvent(new Event('input', { bubbles: true }));
    priceInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 4. Inventory
  const inventoryInput = document.querySelector('input[name="inventoryLevels[0]"]') || document.querySelector('input[aria-label*="库存"]');
  if (inventoryInput) {
    inventoryInput.value = product.inventory;
    inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
    inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // 5. Status -> Active
  // The status is usually a custom select. Let's look for "地位" (Status)
  const statusLabels = Array.from(document.querySelectorAll('label, span')).filter(el => el.innerText === '地位' || el.innerText === 'Status');
  for (const label of statusLabels) {
    const container = label.closest('div');
    const select = container?.querySelector('select');
    if (select) {
      select.value = 'ACTIVE';
      select.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      // It might be a Polaris custom select
      const button = container?.querySelector('button');
      if (button && (button.innerText.includes('草稿') || button.innerText.includes('Draft'))) {
        button.click();
        await sleep(500);
        const activeOption = [...document.querySelectorAll('span, div')].find(el => el.innerText === '活动' || el.innerText === 'Active');
        if (activeOption) activeOption.click();
      }
    }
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
      if (confirmButton) confirmButton.click();
      await sleep(1000);
    }
  }

  // 7. Save
  const saveButton = [...document.querySelectorAll('button')].find(b => (b.innerText === '节省' || b.innerText === 'Save') && !b.disabled);
  if (saveButton) {
    saveButton.click();
    return "Saved Successfully";
  }

  return {
    titleFound: !!titleInput,
    priceFound: !!priceInput,
    inventoryFound: !!inventoryInput,
    saveButtonFound: !!saveButton
  };
})()
