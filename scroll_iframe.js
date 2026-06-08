(async () => {
  const iframe = document.querySelector('iframe[title="在线商店"]');
  if (!iframe) return { error: "Iframe not found" };
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.documentElement.scrollTop = doc.documentElement.scrollHeight;
  window.scrollTo(0, document.body.scrollHeight);
  return { success: true };
})()