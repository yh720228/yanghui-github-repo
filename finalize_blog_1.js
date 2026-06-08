(async () => {
  const title = "The Future of Pet Parenting: Smart Tech for Your Furry Friends";
  
  // Title input
  const titleInput = document.querySelector('input[id^="PolarisTextField"]');
  if (titleInput) {
      titleInput.value = title;
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Set Visibility to Visible (可见的)
  // Based on snapshot: e45 is "能见度", radio buttons are nearby.
  const radios = document.querySelectorAll('input[type="radio"]');
  for (const radio of radios) {
      if (radio.value === 'VISIBLE' || radio.nextSibling?.textContent?.includes('可见')) {
          radio.click();
          break;
      }
  }

  // Set Blog to News (消息)
  const blogSelect = document.querySelector('select') || document.querySelector('button[id^="Polariscombobox"]');
  // From snapshot e51 is combobox "博客".
  // Let's try to find it by text or proximity.
  
  return { success: true };
})()