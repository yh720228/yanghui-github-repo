(async () => {
  const videos = Array.from(document.querySelectorAll('video'));
  return videos.map(v => ({
    src: v.src,
    currentSrc: v.currentSrc,
    blob: v.src.startsWith('blob:'),
    rect: v.getBoundingClientRect()
  }));
})()