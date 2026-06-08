(async () => {
  const findItem = (text) => {
    const all = document.querySelectorAll('*');
    for (const el of all) {
      if (el.innerText && el.innerText.includes(text)) {
        return el;
      }
    }
    return null;
  };

  const scrollHistory = async (targetText) => {
    // Find the right panel history list
    const lists = Array.from(document.querySelectorAll('div')).filter(d => d.scrollHeight > d.clientHeight);
    // Usually the one on the right
    const historyList = lists.find(l => l.getBoundingClientRect().left > window.innerWidth / 2) || window;
    
    for (let i = 0; i < 10; i++) {
      if (findItem(targetText)) return "Found " + targetText;
      if (historyList === window) {
        window.scrollBy(0, 1000);
      } else {
        historyList.scrollTop += 1000;
      }
      await new Promise(r => setTimeout(r, 1000));
    }
    return "Not found after scrolling";
  };

  return await scrollHistory('Scene 1');
})()