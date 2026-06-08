(() => {
  const targetText = "Cinematic drone shot, early morning fog over Qujiang river";
  const targetElement = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes(targetText));
  if (!targetElement) return null;
  
  let container = targetElement;
  while (container && !container.querySelector('video')) {
    container = container.parentElement;
    if (container === document.body) break;
  }
  
  const video = container ? container.querySelector('video') : null;
  return video ? video.src : null;
})()