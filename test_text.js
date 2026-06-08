(() => {
  const allText = document.body.innerText;
  const found = allText.includes("Ancient ritual scene of Gumie Kingdom");
  const videos = Array.from(document.querySelectorAll('video')).map(v => v.src);
  return { found, videosCount: videos.length, videos: videos };
})()