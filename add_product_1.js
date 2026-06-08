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

  // Title is a custom element with shadow root
  const titleEl = document.querySelector('[name="title"]');
  if (titleEl) {
    titleEl.value = "PawPals Elite™ Motion-Sensing Flopping Fish - USB Rechargeable Cat/Dog Toy";
    titleEl.dispatchEvent(new Event('input', { bubbles: true }));
    titleEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Description
  const descEl = document.querySelector('[name="descriptionHtml"]');
  if (descEl) {
    descEl.value = "Hyper-realistic flopping fish toy to keep your pet entertained for hours. Mimics real fish movement to trigger hunting instincts and reduce boredom/anxiety. USB Rechargeable, safe, non-toxic materials, and washable cover.";
    descEl.dispatchEvent(new Event('input', { bubbles: true }));
    descEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Price
  const priceEl = document.querySelector('[name="price"]');
  if (priceEl) {
    priceEl.value = "19.99";
    priceEl.dispatchEvent(new Event('input', { bubbles: true }));
    priceEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  await new Promise(r => setTimeout(r, 1000));

  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('节省') || b.innerText.includes('Save') || b.innerText.includes('节省'));
  if (saveBtn) {
    // If it's disabled, maybe we need to wait or trigger more events
    saveBtn.click();
  }
  return { status: "Success", title: document.title };
})()