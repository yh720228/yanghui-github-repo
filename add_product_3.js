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
    titleEl.value = "PawPals Elite™ 5-in-1 Pro-Clean Pet Grooming Vacuum & Deshedding Kit - Low Noise";
    titleEl.dispatchEvent(new Event('input', { bubbles: true }));
    titleEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const descEl = document.querySelector('[name="descriptionHtml"]');
  if (descEl) {
    descEl.value = "Tired of finding pet hair everywhere? The PawPals Elite™ Pro-Clean captures 99% of loose hair directly into a high-capacity dustbin. 5-in-1 Versatility (Vacuum, Deshedding, Trimming, Cleaning). Ultra-Quiet Technology (under 60dB). 3 Adjustable Suction Levels.";
    descEl.dispatchEvent(new Event('input', { bubbles: true }));
    descEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const priceEl = document.querySelector('[name="price"]');
  if (priceEl) {
    priceEl.value = "129.99";
    priceEl.dispatchEvent(new Event('input', { bubbles: true }));
    priceEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  await new Promise(r => setTimeout(r, 1000));

  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save') || b.innerText.includes('节省'));
  if (saveBtn) {
    saveBtn.click();
  }
  return { status: "Product 3 creation initiated" };
})()