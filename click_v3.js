(() => {
  const findElementByText = (text) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while(node = walker.nextNode()) {
      if (node.textContent.includes(text)) return node.parentElement;
    }
    return null;
  };

  const el = findElementByText("Ancient ritual scene of Gumie Kingdom");
  if (!el) return { error: "Text not found" };

  let card = el;
  while (card && !card.className.includes("HistoryItem") && !card.className.includes("card")) {
    card = card.parentElement;
    if (!card || card === document.body) break;
  }
  // If no card class found, use the one with many buttons
  if (!card || card.querySelectorAll('button').length < 3) {
      card = el;
      while (card && card.querySelectorAll('button').length < 5) card = card.parentElement;
  }

  const buttons = Array.from(card.querySelectorAll('button'));
  const downloadBtn = buttons.find(b => {
    const html = b.innerHTML.toLowerCase();
    return html.includes('download') || html.includes('下载') || html.includes('icon-download');
  });

  if (downloadBtn) {
    downloadBtn.click();
    return { success: true, message: "Clicked download button by icon/text" };
  }

  // If still not found, try the 4th iconic button
  const iconicButtons = buttons.filter(b => b.className.includes('generic-button'));
  if (iconicButtons.length >= 4) {
    iconicButtons[3].click();
    return { success: true, message: "Clicked 4th iconic button" };
  }

  return { error: "Could not find download button", buttonsCount: buttons.length };
})()