(async () => {
  const findScrollable = () => {
    const all = document.querySelectorAll('*');
    for (const el of all) {
      if (el.scrollHeight > el.clientHeight && (el.className.includes('Creation') || el.className.includes('list'))) {
        return el;
      }
    }
    return null;
  };

  const container = findScrollable();
  if (container) {
    for (let i = 0; i < 5; i++) {
      container.scrollTop += 1000;
      await new Promise(r => setTimeout(r, 500));
    }
    return "Scrolled 5 times";
  }
  return "Container not found";
})()