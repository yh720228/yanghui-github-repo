(async () => {
  // Find the video item with our prompt
  const items = Array.from(document.querySelectorAll('div, section')).filter(el => 
    el.innerText && el.innerText.includes('Lively village workshop in Qujiang')
  );
  
  if (items.length === 0) return { error: "Video item not found" };
  
  // The last one is usually the most specific container
  const container = items[items.length - 1];
  
  // Find the download button - usually an SVG with path for download or title "下载"
  const downloadBtn = Array.from(container.querySelectorAll('button, span, i')).find(el => 
    el.innerText === '下载' || 
    el.title === '下载' || 
    (el.querySelector('svg') && el.querySelector('svg').innerHTML.includes('download')) ||
    el.innerHTML.includes('download')
  );
  
  if (downloadBtn) {
    downloadBtn.click();
    return { success: true, clicked: "Download button" };
  }
  
  // Fallback: click the video to open it and then find the download button in the modal
  container.click();
  await new Promise(r => setTimeout(r, 2000));
  
  const modalDownloadBtn = Array.from(document.querySelectorAll('button')).find(el => 
    el.innerText === '下载' || el.title === '下载' || el.innerText.includes('下载')
  );
  
  if (modalDownloadBtn) {
    modalDownloadBtn.click();
    return { success: true, clicked: "Modal download button" };
  }

  return { error: "Download button not found" };
})()