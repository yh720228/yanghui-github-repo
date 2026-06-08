(async () => {
  const images = Array.from(document.querySelectorAll('img, video'));
  return { __result: images.map(img => ({
    tagName: img.tagName,
    src: img.src || img.currentSrc,
    alt: img.alt,
    rect: img.getBoundingClientRect()
  })) };
})()