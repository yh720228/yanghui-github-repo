(async () => {
  const iframe = document.querySelector('iframe[title="在线商店"]');
  if (!iframe) return { error: "Iframe not found" };
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  const themeItems = Array.from(doc.querySelectorAll('div, li')).filter(e => 
    e.textContent.includes('Dawn')
  );
  return themeItems.map(e => ({
    text: e.textContent.slice(0, 50),
    html: e.innerHTML.slice(0, 200)
  }));
})()