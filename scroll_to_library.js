(async () => {
  const iframe = document.querySelector('iframe[title="在线商店"]');
  if (!iframe) return { error: "Iframe not found" };
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  const libraryHeader = Array.from(doc.querySelectorAll('h2, h3, div')).find(e => e.textContent.includes('Theme library') || e.textContent.includes('主题库'));
  if (libraryHeader) {
    libraryHeader.scrollIntoView();
    return { success: true, message: "Scrolled to Theme library" };
  }
  return { error: "Theme library header not found" };
})()