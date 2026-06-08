(async () => {
  const findScrollableHistory = () => {
    const divs = Array.from(document.querySelectorAll('div'));
    // Find a div that has many children and is scrollable, or contains "历史创作"
    const historyHeader = divs.find(d => d.innerText === '历史创作');
    if (historyHeader) {
      // The sibling or parent's sibling might be the list
      let next = historyHeader.nextElementSibling;
      while (next) {
        if (next.scrollHeight > next.clientHeight) return next;
        next = next.nextElementSibling;
      }
    }
    return null;
  };

  const list = findScrollableHistory();
  if (list) {
    list.scrollTop += 2000;
    return "Scrolled history";
  }
  return "History list not found";
})()