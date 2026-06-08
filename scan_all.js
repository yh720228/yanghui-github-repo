(async () => {
  const result = [];

  function scan(doc, prefix) {
    const inputs = Array.from(doc.querySelectorAll('input, textarea, button'));
    inputs.forEach(i => {
      result.push({
        p: prefix,
        tag: i.tagName,
        type: i.type,
        name: i.name,
        id: i.id,
        val: i.value || i.innerText,
        label: i.getAttribute('aria-label') || i.placeholder
      });
    });

    const frames = Array.from(doc.querySelectorAll('iframe'));
    frames.forEach((f, idx) => {
      try {
        if (f.contentDocument) {
          scan(f.contentDocument, prefix + ' > frame[' + idx + ']');
        }
      } catch (e) {
        result.push({ p: prefix + ' > frame[' + idx + ']', error: e.toString() });
      }
    });
  }

  scan(document, 'main');
  return { __result: result.slice(0, 50) };
})()
