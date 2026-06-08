(async () => {
  const elements = Array.from(document.querySelectorAll('div'));
  const historyContainer = elements.find(el => el.scrollHeight > el.clientHeight && (el.className.includes('CreationList') || el.className.includes('history')));
  if (historyContainer) {
    historyContainer.scrollTop += 1000;
    return "Scrolled history container";
  }
  window.scrollBy(0, 1000);
  return "Scrolled window";
})()