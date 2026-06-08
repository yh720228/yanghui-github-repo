(async () => {
  const chapters = [];
  // Select all chapter items. Usually they are in a list.
  // The snapshot shows "草稿箱" and "已发布".
  // Let's find all text that looks like a chapter.
  const sidebar = document.querySelector('.side-bar-content') || document.body;
  const items = sidebar.querySelectorAll('li, .chapter-item, a');
  
  // Expand "已发布" if it's collapsed. 
  // Often there's a click needed.
  const publishedHeader = Array.from(document.querySelectorAll('p, span, div')).find(el => el.textContent.includes('已发布'));
  if (publishedHeader) {
    publishedHeader.click();
    await new Promise(r => setTimeout(r, 1000));
  }

  // Get all chapter info
  const allText = document.body.innerText;
  return {
    allText: allText,
    chapters: Array.from(document.querySelectorAll('li')).map(li => li.innerText)
  };
})()