(async () => {
  const titleInput = document.querySelector('input[name="title"]');
  if (titleInput) {
    titleInput.value = "Hugo Essentials™ Streetwear Oversized T-Shirt";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Find inventory input. Shopify often uses a button that opens a popover or just an input.
  // In the snapshot, ref=e76 is a button with text "0".
  const inventoryButton = document.querySelector('button[aria-label*="店铺位置"], button[id*="Inventory"]');
  // Actually, let's just find all number inputs and see if we can find it.
  // Or better, use the ref from snapshot if possible.
  // But refs might change.
  
  // For inventory, it's often better to click the cell and type.
  
  return {
    titleFound: !!titleInput,
    currentTitle: titleInput ? titleInput.value : null
  };
})()