(async () => {
  const imageUrl = "https://image.chewy.com/catalog/general/images/frisco-interactive-flopping-fish-electronic-cat-toy-with-catnip/img-387041._AC_SX500_SY400_QL75_V1_.jpg";
  const brandToReplace = "PawPals Elite™";
  const targetBrand = "Hugo shop™";
  
  const results = { __debug: [], __result: {} };

  try {
    // 0. Aggressive Modal Removal
    const closeModals = () => {
        const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('关闭') || b.textContent.includes('Close') || b.getAttribute('aria-label')?.includes('Close'));
        if (closeBtn) {
            closeBtn.click();
            return true;
        }
        // Force remove overlay if click fails
        const overlays = document.querySelectorAll('[role="dialog"], .Polaris-Modal-Dialog__Modal, .Polaris-Backdrop');
        if (overlays.length > 0) {
            overlays.forEach(o => o.remove());
            return true;
        }
        return false;
    };
    
    closeModals();
    await new Promise(r => setTimeout(r, 500));

    // 1. Rename title
    const titleField = document.querySelector('input[name="title"], textarea[name="title"]');
    if (titleField) {
      let currentTitle = titleField.value;
      if (!currentTitle.startsWith(targetBrand)) {
        if (currentTitle.startsWith(brandToReplace)) {
          currentTitle = currentTitle.replace(brandToReplace, targetBrand);
        } else {
          currentTitle = targetBrand + " " + currentTitle;
        }
        titleField.value = currentTitle;
        titleField.dispatchEvent(new Event('input', { bubbles: true }));
        titleField.dispatchEvent(new Event('change', { bubbles: true }));
        results.__debug.push(`Title renamed to: ${currentTitle}`);
      }
    }

    // 2. Fix empty option name error if present (common issue in this store)
    const errorAlert = document.querySelector('.Polaris-Banner--statusCritical');
    if (errorAlert && errorAlert.textContent.includes('选项名称不能为空')) {
        const optionNameField = document.querySelector('input[placeholder="Size"], input[placeholder="尺寸"], .Polaris-TextField__Input[aria-label="选项名称"]');
        if (optionNameField) {
            optionNameField.value = "Size";
            optionNameField.dispatchEvent(new Event('input', { bubbles: true }));
            optionNameField.dispatchEvent(new Event('change', { bubbles: true }));
            results.__debug.push("Fixed empty option name");
        }
    }

    // 3. Set status to Active
    const statusBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('地位') || b.textContent.includes('Status'));
    if (statusBtn && !statusBtn.textContent.includes('积极的') && !statusBtn.textContent.includes('Active')) {
        statusBtn.click();
        await new Promise(r => setTimeout(r, 800));
        const activeOption = Array.from(document.querySelectorAll('[role="menuitem"], .Polaris-ActionList__Item')).find(i => i.textContent.includes('积极的') || i.textContent.includes('Active'));
        if (activeOption) {
            activeOption.click();
            results.__debug.push("Status set to active");
        }
    }

    // 4. Add image from URL
    // Check if the specific image already exists to avoid duplicates
    const existingImages = Array.from(document.querySelectorAll('img')).map(img => img.src);
    const imageAlreadyExists = existingImages.some(src => src.includes('img-387041'));
    
    if (!imageAlreadyExists) {
        const addBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('上传') || b.textContent.includes('Add'));
        if (addBtn) {
           addBtn.click();
           await new Promise(r => setTimeout(r, 1000));
           const menuItems = Array.from(document.querySelectorAll('button, [role="menuitem"], .Polaris-ActionList__Item'));
           const fromUrl = menuItems.find(i => i.textContent.includes('Add from URL') || i.textContent.includes('从 URL 添加'));
           if (fromUrl) {
               fromUrl.click();
               await new Promise(r => setTimeout(r, 1000));
               const input = document.querySelector('input[placeholder="https://"]');
               if (input) {
                 input.value = imageUrl;
                 input.dispatchEvent(new Event('input', { bubbles: true }));
                 input.dispatchEvent(new Event('change', { bubbles: true }));
                 await new Promise(r => setTimeout(r, 500));
                 
                 const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('添加文件') || b.textContent.includes('Add file'));
                 if (submitBtn) {
                   submitBtn.click();
                   results.__debug.push("Image added from URL");
                   await new Promise(r => setTimeout(r, 3000));
                 }
               }
           }
        }
    } else {
        results.__debug.push("Image already exists");
    }

    // 5. Save
    const saveButtons = Array.from(document.querySelectorAll('button')).filter(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
    let saveBtn = saveButtons.find(b => !b.disabled);
    
    // If still disabled, maybe some field needs interaction
    if (!saveBtn) {
        results.__debug.push("Save button disabled, trying to trigger a change...");
        const descField = document.querySelector('iframe'); // description iframe
        if (descField) {
            // trigger something
        }
    }

    saveBtn = saveButtons.find(b => !b.disabled);
    if (saveBtn) {
      saveBtn.click();
      results.__debug.push("Save button clicked");
      await new Promise(r => setTimeout(r, 3000));
      results.__result.success = true;
    } else {
      results.__debug.push("Save button not found or still disabled");
      results.__result.success = false;
    }

  } catch (e) {
    results.__debug.push(`Error: ${e.message}`);
    results.__result.success = false;
  }
  
  return results;
})()