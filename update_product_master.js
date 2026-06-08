(async () => {
  const imageUrl = "https://image.chewy.com/catalog/general/images/frisco-interactive-flopping-fish-electronic-cat-toy-with-catnip/img-387041._AC_SX500_SY400_QL75_V1_.jpg";
  const brandToReplace = "PawPals Elite™";
  const targetBrand = "Hugo shop™";
  
  const results = { __debug: [], __result: { success: false } };

  try {
    // 0. Remove blocking elements
    const cleanup = () => {
        document.querySelectorAll('[role="dialog"], .Polaris-Modal-Dialog__Modal, .Polaris-Backdrop, #PolarisPortalsContainer').forEach(i => i.remove());
        document.body.classList.remove('Polaris-Modal-Messaging__Container--hasModal');
    };
    cleanup();
    await new Promise(r => setTimeout(r, 800));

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
        results.__debug.push(`Title set to: ${currentTitle}`);
      } else {
        results.__debug.push("Title already correct");
      }
    }

    // 2. Fix potential empty option name error (common issue in this store's data)
    const optionNameField = document.querySelector('input[placeholder="Size"], input[placeholder="尺寸"], .Polaris-TextField__Input[aria-label="选项名称"]');
    if (optionNameField && !optionNameField.value) {
        optionNameField.value = "Size";
        optionNameField.dispatchEvent(new Event('input', { bubbles: true }));
        optionNameField.dispatchEvent(new Event('change', { bubbles: true }));
        const optionValueField = document.querySelector('input[placeholder="Medium"], input[placeholder="中等的"]');
        if (optionValueField && !optionValueField.value) {
            optionValueField.value = "Standard";
            optionValueField.dispatchEvent(new Event('input', { bubbles: true }));
            optionValueField.dispatchEvent(new Event('change', { bubbles: true }));
        }
        results.__debug.push("Fixed empty option");
    }

    // 3. Set status to Active
    const statusBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('地位') || b.textContent.includes('Status'));
    if (statusBtn && !statusBtn.textContent.includes('积极的') && !statusBtn.textContent.includes('Active')) {
        statusBtn.click();
        await new Promise(r => setTimeout(r, 1000));
        const activeOption = Array.from(document.querySelectorAll('[role="menuitem"], .Polaris-ActionList__Item')).find(i => i.textContent.includes('积极的') || i.textContent.includes('Active'));
        if (activeOption) {
            activeOption.click();
            results.__debug.push("Status set to Active");
        }
    } else {
        results.__debug.push("Status already Active");
    }

    // 4. Add image from URL
    // Check if image exists
    const hasTargetImage = Array.from(document.querySelectorAll('img')).some(img => img.src.includes('img-387041'));
    if (!hasTargetImage) {
        const addBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent.includes('上传') || b.textContent.includes('Add')) && !b.disabled);
        if (addBtn) {
           addBtn.click();
           await new Promise(r => setTimeout(r, 1000));
           const menuItems = Array.from(document.querySelectorAll('button, [role="menuitem"], .Polaris-ActionList__Item'));
           const fromUrl = menuItems.find(i => i.textContent.includes('Add from URL') || i.textContent.includes('从 URL 添加'));
           if (fromUrl) {
               fromUrl.click();
               await new Promise(r => setTimeout(r, 1200));
               const input = document.querySelector('input[placeholder="https://"]');
               if (input) {
                 input.value = imageUrl;
                 input.dispatchEvent(new Event('input', { bubbles: true }));
                 input.dispatchEvent(new Event('change', { bubbles: true }));
                 await new Promise(r => setTimeout(r, 500));
                 
                 const submitBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('添加文件') || b.textContent.includes('Add file'));
                 if (submitBtn) {
                   submitBtn.click();
                   results.__debug.push("Image adding...");
                   await new Promise(r => setTimeout(r, 4000));
                 }
               }
           }
        }
    } else {
        results.__debug.push("Image already present");
    }

    // 5. Final Save
    // The "Save" button is usually in the top bar and might be inside a toolbar or just a button.
    const saveBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent.includes('节省') || b.textContent.includes('Save')) && !b.disabled);
    if (saveBtn) {
      saveBtn.click();
      results.__debug.push("Save clicked");
      await new Promise(r => setTimeout(r, 3000));
      results.__result.success = true;
    } else {
      results.__debug.push("Save button disabled or not found");
      results.__result.success = false;
    }

  } catch (e) {
    results.__debug.push(`Error: ${e.message}`);
    results.__result.success = false;
  }
  
  return results;
})()