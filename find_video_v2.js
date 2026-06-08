(async () => {
  const findDownloadUrl = () => {
    // Look for all video cards
    const cards = Array.from(document.querySelectorAll('div')).filter(el => 
      el.innerText.includes("Ancient ritual scene of Gumie Kingdom") && 
      el.innerText.includes("1080p")
    );
    
    if (cards.length === 0) return { error: "Card not found" };
    
    // Pick the most specific one (shortest text that contains the prompt)
    const card = cards.sort((a, b) => a.innerText.length - b.innerText.length)[0];
    
    // Look for the download button in this card
    // The download button often has an icon or a specific class
    const downloadBtn = card.querySelector('button .anticon-download, .anticon-download, [title*="下载"], [title*="Download"], .download-icon');
    
    // Sometimes it's a simple button with an icon
    const allBtns = Array.from(card.querySelectorAll('button'));
    // The download button is usually the 4th one in the bottom-right row
    // but let's try to find it by icon or action
    
    // Let's also look for any video source
    const video = card.querySelector('video');
    const videoSrc = video ? video.src : null;
    
    // Check if there's a link with 'blob:' or 'http' that looks like a video
    const links = Array.from(card.querySelectorAll('a')).map(a => a.href).filter(h => h.includes('.mp4') || h.includes('video'));

    return {
      cardText: card.innerText.substring(0, 100),
      videoSrc: videoSrc,
      links: links,
      btnCount: allBtns.length
    };
  };

  return findDownloadUrl();
})()