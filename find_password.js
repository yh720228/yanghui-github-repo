(async () => {
  const findInIframe = (iframe) => {
    try {
      const doc = iframe.contentDocument || iframe.contentWindow.document;
      const inputs = Array.from(doc.querySelectorAll('input, textarea'));
      const passwordInput = inputs.find(i => i.name === 'password' || i.id === 'password' || i.id.includes('password'));
      return passwordInput ? passwordInput.value : null;
    } catch (e) {
      return null;
    }
  };

  const iframes = Array.from(document.querySelectorAll('iframe'));
  for (const iframe of iframes) {
    const pwd = findInIframe(iframe);
    if (pwd) return pwd;
  }
  
  // If not in iframe (unlikely but possible), check main doc
  const inputs = Array.from(document.querySelectorAll('input, textarea'));
  const passwordInput = inputs.find(i => i.name === 'password' || i.id === 'password' || i.id.includes('password'));
  return passwordInput ? passwordInput.value : "Password not found";
})()
