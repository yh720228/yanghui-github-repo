(async () => {
  const scrollable = document.querySelector('[class*="CreationList"], [class*="history"], [class*="list"]');
  if (scrollable) {
    scrollable.scrollTop += 500;
    return "Scrolled";
  }
  window.scrollBy(0, 500);
  return "Scrolled window";
})()