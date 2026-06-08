(async () => {
  const log = [];
  try {
    // Wait for elements to be present
    const waitFor = (selector, timeout = 5000) => {
      return new Promise((resolve, reject) => {
        const start = Date.now();
        const interval = setInterval(() => {
          const el = document.querySelector(selector);
          if (el) { clearInterval(interval); resolve(el); }
          else if (Date.now() - start > timeout) { clearInterval(interval); reject(new Error(`Timeout waiting for ${selector}`)); }
        }, 100);
      });
    };

    // 1. Title Rename
    const titleInput = document.querySelector('input[name="title"]') || document.querySelector('input#product-title') || Array.from(document.querySelectorAll('input')).find(i => i.placeholder === '标题' || i.placeholder === 'Title');
    if (titleInput && !titleInput.value.startsWith('Hugo shop™')) {
      titleInput.value = 'Hugo shop™ ' + titleInput.value;
      titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      titleInput.dispatchEvent(new Event('change', { bubbles: true }));
      log.push('Title renamed');
    } else if (titleInput) {
      log.push('Title already renamed');
    }

    // 2. Add image from URL (Skip if already has images? No, instruction says ADD)
    // Find the Add from URL action. In Shopify it's often inside a dropdown or a separate button.
    const mediaSection = Array.from(document.querySelectorAll('h2, p')).find(el => el.innerText.includes('Media') || el.innerText.includes('媒体'))?.closest('.Polaris-LegacyCard') || document.body;
    const addMediaButton = Array.from(mediaSection.querySelectorAll('button')).find(b => b.innerText.includes('Add') || b.innerText.includes('添加') || b.getAttribute('aria-label')?.includes('Add'));
    
    if (addMediaButton) {
      // Check for Add from URL directly
      let fromUrlOption = Array.from(document.querySelectorAll('button, span')).find(el => el.innerText.includes('Add from URL') || el.innerText.includes('从 URL 添加'));
      if (!fromUrlOption) {
        // Try to click the dropdown arrow first
        const dropdown = addMediaButton.parentElement.querySelector('button[aria-haspopup="true"]');
        if (dropdown) {
          dropdown.click();
          await new Promise(r => setTimeout(r, 800));
          fromUrlOption = Array.from(document.querySelectorAll('button, span')).find(el => el.innerText.includes('URL'));
        }
      }
      
      if (fromUrlOption) {
        fromUrlOption.click();
        await new Promise(r => setTimeout(r, 1000));
        const urlInput = document.querySelector('input[placeholder*="URL"]');
        if (urlInput) {
          urlInput.value = window.targetImageUrl; // Set via window
          urlInput.dispatchEvent(new Event('input', { bubbles: true }));
          const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Add image') || b.innerText.includes('添加图片'));
          if (addBtn) addBtn.click();
          log.push('Image added from URL');
        } else {
          log.push('URL input not found');
        }
      } else {
        log.push('Add from URL option not found');
      }
    } else {
      log.push('Add media button not found');
    }

    // 3. Set Inventory to 100
    // Look for the Available inventory field in the table
    const inventorySection = Array.from(document.querySelectorAll('h2, p')).find(el => el.innerText.includes('Inventory') || el.innerText.includes('存货'))?.closest('.Polaris-LegacyCard') || document.body;
    const availableCell = Array.from(inventorySection.querySelectorAll('button, span')).find(el => el.innerText === '0' || el.innerText === '库存0件');
    if (availableCell) {
      availableCell.click();
      await new Promise(r => setTimeout(r, 800));
      // Find the number input that appeared
      const inventoryInput = document.querySelector('input[type="number"]');
      if (inventoryInput) {
          inventoryInput.value = '100';
          inventoryInput.dispatchEvent(new Event('input', { bubbles: true }));
          inventoryInput.dispatchEvent(new Event('change', { bubbles: true }));
          log.push('Inventory set to 100 via click');
      } else {
          log.push('Inventory input not found after click');
      }
    } else {
      // Try finding the input directly
      const inputs = Array.from(inventorySection.querySelectorAll('input[type="number"]'));
      if (inputs.length > 0) {
        inputs[0].value = '100';
        inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
        log.push('Inventory set to 100 via direct input');
      } else {
        log.push('Inventory field not found');
      }
    }

    // 4. Save
    await new Promise(r => setTimeout(r, 1000));
    const saveButton = Array.from(document.querySelectorAll('button')).find(b => (b.innerText === 'Save' || b.innerText === '节省') && !b.disabled);
    if (saveButton) {
      saveButton.click();
      log.push('Saved');
    } else {
      log.push('Save button not found or disabled');
    }

  } catch (e) {
    log.push('Error: ' + e.message);
  }
  return log;
})()