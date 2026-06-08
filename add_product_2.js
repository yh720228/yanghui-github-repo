(async () => {
  const setVal = (selector, val) => {
    const el = document.querySelector(selector);
    if (el) {
      el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
    return false;
  };

  const titleEl = document.querySelector('[name="title"]');
  if (titleEl) {
    titleEl.value = "PawPals Elite™ Self-Cleaning Slicker Brush - Professional Pet Grooming Tool";
    titleEl.dispatchEvent(new Event('input', { bubbles: true }));
    titleEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const descEl = document.querySelector('[name="descriptionHtml"]');
  if (descEl) {
    descEl.value = "Keep your pet's coat shiny and clean with the PawPals Elite™ Self-Cleaning Slicker Brush. Featuring a high problem-solver 'satisfying' content design. One-button hair removal makes cleanup a breeze.";
    descEl.dispatchEvent(new Event('input', { bubbles: true }));
    descEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const priceEl = document.querySelector('[name="price"]');
  if (priceEl) {
    priceEl.value = "24.99";
    priceEl.dispatchEvent(new Event('input', { bubbles: true }));
    priceEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  await new Promise(r => setTimeout(r, 1000));

  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save') || b.innerText.includes('节省'));
  if (saveBtn) {
    saveBtn.click();
  }
  return { status: "Product 2 creation initiated" };
})()