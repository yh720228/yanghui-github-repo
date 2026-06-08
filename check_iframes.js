(async () => {
  const iframes = Array.from(document.querySelectorAll('iframe'));
  return iframes.map(f => ({
    src: f.src,
    id: f.id,
    className: f.className
  }));
})()