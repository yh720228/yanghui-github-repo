(async () => {
  const elements = Array.from(document.querySelectorAll('*'));
  const targetElement = elements.find(el => 
    el.innerText && 
    el.innerText.includes('Cinematic drone shot, early morning fog over Qujiang river') &&
    el.innerText.includes('视频生成')
  );
  
  if (!targetElement) return "NOT_FOUND";
  
  // Try to find the nearest ancestor that contains all the controls for this video
  let container = targetElement;
  while (container && !container.querySelector('video') && !container.querySelector('img')) {
      container = container.parentElement;
  }
  // Let's broaden the container search.
  // Usually these items are in a list.
  
  const buttons = Array.from(targetElement.parentElement.parentElement.querySelectorAll('button'));
  const buttonData = buttons.map(b => ({
    title: b.getAttribute('title') || b.getAttribute('aria-label') || '',
    className: b.className,
    text: b.innerText
  }));
  
  return {
    found: true,
    buttons: buttonData,
    text: targetElement.innerText.substring(0, 100)
  };
})()