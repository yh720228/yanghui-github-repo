(() => {
  const result = [];
  const inputs = Array.from(document.querySelectorAll('input, textarea, button'));
  inputs.forEach(i => {
    result.push({
      tag: i.tagName,
      type: i.type,
      name: i.name,
      id: i.id,
      val: (i.value || i.innerText || '').substring(0, 20),
      label: i.getAttribute('aria-label') || i.placeholder
    });
  });
  return { __result: result.slice(0, 20) };
})()
