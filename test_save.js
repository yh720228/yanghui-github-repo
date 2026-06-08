(async () => {
  const blogId = "614003507496";
  window.location.href = `https://admin.shopify.com/store/u8knnu-z0/content/articles/${blogId}`;
  
  await new Promise(r => {
      const check = () => {
          if (document.querySelector('input[id^="PolarisTextField"]')) r();
          else setTimeout(check, 500);
      };
      check();
  });

  // Force Visibility to Visible
  const visibleRadio = Array.from(document.querySelectorAll('input[type="radio"]')).find(r => r.value === 'VISIBLE' || r.id.includes('visible'));
  if (visibleRadio) {
      visibleRadio.click();
      visibleRadio.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Ensure Title is English
  const titleInput = document.querySelector('input[id^="PolarisTextField"]');
  titleInput.value = "The Future of Pet Parenting: Smart Tech for Your Furry Friends";
  titleInput.dispatchEvent(new Event('input', { bubbles: true }));
  titleInput.dispatchEvent(new Event('change', { bubbles: true }));

  await new Promise(r => setTimeout(r, 1000));
  const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
  if (saveBtn) saveBtn.click();
  
  return { status: 'Attempted' };
})()