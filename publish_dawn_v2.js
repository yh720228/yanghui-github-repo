(async () => {
  const iframe = document.querySelector('iframe[title="在线商店"]');
  if (!iframe) return { error: "Iframe not found" };
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  const buttons = Array.from(doc.querySelectorAll('button'));
  const publishButton = buttons.find(b => b.textContent.includes('Publish') || b.textContent.includes('发布'));
  if (publishButton) {
    publishButton.click();
    return { success: true, message: "Clicked publish button" };
  }
  // If not found, scroll and try again
  doc.documentElement.scrollTop += 500;
  return { error: "Publish button not found after scroll", buttonTexts: buttons.map(b => b.textContent) };
})()