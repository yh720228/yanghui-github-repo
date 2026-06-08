(() => {
  const elements = Array.from(document.querySelectorAll('*'));
  const targetElement = elements.find(el => 
    el.innerText && 
    el.innerText.includes('Cinematic drone shot, early morning fog over Qujiang river')
  );
  
  if (!targetElement) return "STRING: NOT_FOUND";
  
  const buttons = Array.from(targetElement.closest('div[class*="item"]')?.querySelectorAll('button') || targetElement.parentElement.parentElement.querySelectorAll('button'));
  
  const buttonInfo = buttons.map(b => b.getAttribute('title') || b.getAttribute('aria-label') || b.className || 'no-info').join(' | ');
  
  return "STRING: FOUND: " + buttonInfo;
})()