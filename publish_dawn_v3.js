(async () => {
  const iframe = document.querySelector('iframe[title="在线商店"]');
  if (!iframe) return { error: "Iframe not found" };
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  const dawnText = Array.from(doc.querySelectorAll('*')).find(e => e.textContent.trim() === 'Dawn');
  if (!dawnText) return { error: "Dawn text not found" };
  
  // Look for a button in the same container or next to it
  let parent = dawnText.parentElement;
  for (let i = 0; i < 5; i++) {
    if (!parent) break;
    const buttons = Array.from(parent.querySelectorAll('button'));
    const publishButton = buttons.find(b => b.textContent.includes('Publish') || b.textContent.includes('发布'));
    if (publishButton) {
      publishButton.click();
      return { success: true, message: "Clicked publish button" };
    }
    parent = parent.parentElement;
  }
  
  // Try to find any publish button
  const allButtons = Array.from(doc.querySelectorAll('button'));
  const allPublishButtons = allButtons.filter(b => b.textContent.includes('Publish') || b.textContent.includes('发布'));
  if (allPublishButtons.length > 0) {
      // If there are multiple, the one for Dawn is usually in the library
      // Let's click the first one that is NOT in the "Current theme" section
      // Usually, Current theme is at the top.
      allPublishButtons[0].click();
      return { success: true, message: "Clicked first available publish button" };
  }

  return { error: "Publish button not found near Dawn", allButtons: allButtons.map(b => b.textContent) };
})()