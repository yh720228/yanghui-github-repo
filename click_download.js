(() => {
  const targetText = "Cinematic drone shot, early morning fog over Qujiang river";
  const allElements = Array.from(document.querySelectorAll('*'));
  const targetElement = allElements.find(el => el.innerText && el.innerText.includes(targetText));
  
  if (!targetElement) return "PROMPT NOT FOUND";
  
  // Find the container. Usually it's an element with a class like 'item' or similar.
  let container = targetElement;
  while (container && !container.innerHTML.includes('下载')) {
    container = container.parentElement;
    if (container === document.body) break;
  }
  
  if (!container) return "CONTAINER NOT FOUND";
  
  const downloadButton = container.querySelector('button[title="下载"], button[aria-label="下载"], button[title="Download"]');
  if (downloadButton) {
    downloadButton.click();
    return "CLICKED DOWNLOAD";
  }
  
  // If not found by title, try to find any button that might be it
  const buttons = Array.from(container.querySelectorAll('button'));
  const dlBtn = buttons.find(b => b.innerHTML.includes('download') || b.className.includes('download'));
  if (dlBtn) {
    dlBtn.click();
    return "CLICKED DOWNLOAD (BY CLASS)";
  }
  
  return "DOWNLOAD BUTTON NOT FOUND IN CONTAINER";
})()