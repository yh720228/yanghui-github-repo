(async () => {
  const title = "Essential Safety Tips for Summer Pet Outings";
  const content = `
    <p>Summer is a fantastic time for outdoor adventures with your pets, but it also brings unique challenges. From high temperatures to longer days, keeping your furry friends safe and comfortable requires a bit of extra planning.</p>
    <h3>Hydration is #1</h3>
    <p>Heatstroke can happen quickly, even on relatively mild summer days. Always carry a reliable source of fresh water. Our <strong>4-in-1 Portable Water Bottle</strong> is the ultimate travel companion, featuring a built-in bowl, food storage, and even a poop bag dispenser for ultimate convenience during long walks or hikes.</p>
    <h3>High Visibility for Late Evening Walks</h3>
    <p>Summer means longer days and often, later evening walks to avoid the peak heat. Ensure your pet is always visible to traffic and other walkers with the <strong>Waterproof LED Safety Collar</strong>. Its bright glow ensures you never lose sight of your companion, whether you're at the beach or a campsite.</p>
    <h3>Keep That Coat Cool</h3>
    <p>A well-groomed coat is a cooler coat. Regularly removing loose fur and mats allows for better airflow and helps your pet regulate their body temperature. The <strong>Self-Cleaning Slicker Brush</strong> makes daily grooming a breeze, keeping your pet's coat smooth and healthy throughout the season.</p>
    <p>By following these simple safety steps, you and your pets can make the most of the summer sunshine together safely.</p>
  `;

  // Title
  const titleInput = document.querySelector('input[id^="PolarisTextField"]');
  if (titleInput) {
    titleInput.value = title;
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Content
  const iframe = document.querySelector('iframe');
  if (iframe) {
    const doc = iframe.contentDocument || iframe.contentWindow.document;
    doc.body.innerHTML = content;
    doc.body.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // Set Visibility to Visible (可见的)
  const radios = Array.from(document.querySelectorAll('input[type="radio"]'));
  const visibleRadio = radios.find(r => r.value === 'VISIBLE' || r.nextSibling?.textContent?.includes('可见'));
  if (visibleRadio) visibleRadio.click();

  // Wait a bit then save
  await new Promise(r => setTimeout(r, 1000));
  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
  if (saveBtn && !saveBtn.disabled) {
    saveBtn.click();
    return { success: true };
  }
  return { error: 'Save button not found or disabled' };
})()