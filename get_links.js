(() => {
  const targetText = "Cinematic drone shot, early morning fog over Qujiang river";
  const targetElement = Array.from(document.querySelectorAll('*')).find(el => el.innerText && el.innerText.includes(targetText));
  if (!targetElement) return "NOT FOUND";
  
  let container = targetElement;
  while (container && !container.querySelector('a')) {
    container = container.parentElement;
    if (container === document.body) break;
  }
  
  const links = Array.from(container.querySelectorAll('a'));
  return links.map(a => a.href).join(', ');
})()