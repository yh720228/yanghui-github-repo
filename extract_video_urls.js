(async () => {
  const results = [];
  
  // Find all video items/cards
  // Based on the snapshot and screenshot, the items are listed or in a grid
  // Let's look for text and associated download buttons/video sources
  
  const findVideoData = (promptPart) => {
    const all = document.querySelectorAll('*');
    for (const el of all) {
      if (el.innerText && el.innerText.includes(promptPart)) {
        // Find the closest container that might have the video or download button
        let container = el;
        for (let i = 0; i < 5; i++) {
          if (!container) break;
          const video = container.querySelector('video');
          if (video && video.src) return { src: video.src, prompt: el.innerText };
          
          const downloadBtn = container.querySelector('a[download], button[class*="download"], [class*="download"]');
          // If it's a button, we might need to click it or find the underlying link
          if (downloadBtn) {
             // Try to find a link nearby
             const link = container.querySelector('a[href*=".mp4"]');
             if (link) return { src: link.href, prompt: el.innerText };
          }
          container = container.parentElement;
        }
      }
    }
    return null;
  };

  const part2 = findVideoData('史诗级俯瞰镜头');
  const part1 = findVideoData('Scene 1');
  
  // Try to find the active video source if it's currently displayed
  const activeVideo = document.querySelector('video');
  if (activeVideo && activeVideo.src && !part2) {
     // Check if the current prompt matches
     const promptEl = document.querySelector('.creation-item-info, [class*="info"]');
     if (promptEl && promptEl.innerText.includes('史诗级俯瞰镜头')) {
       results.push({ id: 'part2', src: activeVideo.src });
     }
  } else if (part2) {
    results.push({ id: 'part2', src: part2.src });
  }

  if (part1) {
    results.push({ id: 'part1', src: part1.src });
  }

  return results;
})()