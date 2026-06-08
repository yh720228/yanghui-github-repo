(async () => {
  const findVideoUrl = (text) => {
    const items = Array.from(document.querySelectorAll('*')).filter(el => el.innerText && el.innerText.includes(text));
    for (const item of items) {
      const video = item.querySelector('video');
      if (video && video.src) return video.src;
      // Also check if any sibling or child has a download button with a link
      const links = Array.from(item.parentElement.querySelectorAll('a[href*=".mp4"], a[download]'));
      if (links.length > 0) return links[0].href;
    }
    return null;
  };

  const part2Url = findVideoUrl('史诗级俯瞰镜头');
  const scene1Url = findVideoUrl('Scene 1');
  
  return { part2Url, scene1Url };
})()