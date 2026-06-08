(async () => {
  const items = Array.from(document.querySelectorAll('.kling-video-card, [class*="video-card"], [class*="HistoryItem"]'));
  const targetItem = items.find(item => item.innerText.includes("Ancient ritual scene of Gumie Kingdom"));
  if (!targetItem) return { error: "Video not found in history" };

  // Try to find a download link or button
  const downloadBtn = targetItem.querySelector('button[class*="download"], .anticon-download, [title*="下载"], [title*="Download"]');
  if (downloadBtn) {
    // If it's a link, return the href. If it's a button, we might need to click it.
    // However, some sites generate the URL on click.
    // Let's try to find if there's an <a> tag with download attribute.
    const downloadLink = targetItem.querySelector('a[download]');
    if (downloadLink) return { downloadUrl: downloadLink.href };
    
    // Check if the video tag itself has a src
    const video = targetItem.querySelector('video');
    if (video && video.src) return { videoSrc: video.src };
  }

  // Fallback: search for all video sources in the item
  const videos = Array.from(targetItem.querySelectorAll('video source, video'));
  const src = videos.map(v => v.src || v.getAttribute('src')).find(s => s && s.startsWith('http'));
  
  return { 
    found: true, 
    text: targetItem.innerText,
    src: src || null,
    downloadBtnRef: downloadBtn ? "found" : "not found"
  };
})()