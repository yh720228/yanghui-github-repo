(async () => {
  const allData = [];
  
  const processDocument = (doc, prefix = '') => {
    const inputs = Array.from(doc.querySelectorAll('input, textarea'));
    inputs.forEach(i => {
      allData.push({
        source: prefix || 'main',
        id: i.id,
        name: i.name,
        type: i.type,
        placeholder: i.placeholder,
        value: i.value,
        labelText: i.labels ? Array.from(i.labels).map(l => l.innerText).join(', ') : ''
      });
    });
  };

  processDocument(document);

  const iframes = Array.from(document.querySelectorAll('iframe'));
  for (let idx = 0; idx < iframes.length; idx++) {
    try {
      const doc = iframes[idx].contentDocument || iframes[idx].contentWindow.document;
      processDocument(doc, `iframe-${idx}`);
    } catch (e) {
      allData.push({ source: `iframe-${idx}`, error: e.message });
    }
  }

  return allData;
})()
