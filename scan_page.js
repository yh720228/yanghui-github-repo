(async () => {
  const elements = Array.from(document.querySelectorAll('div, section, article')).filter(el => el.innerText && el.innerText.length > 10 && el.innerText.length < 1000);
  return elements.map(el => ({
    text: el.innerText.substring(0, 200),
    tagName: el.tagName,
    className: el.className
  }));
})()