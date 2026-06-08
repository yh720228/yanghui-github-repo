(async () => {
  const findElementByText = (text) => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
      if (node.textContent.includes(text)) {
        return node.parentElement;
      }
    }
    return null;
  };

  const el = findElementByText('史诗级俯瞰镜头');
  if (el) {
    el.click();
    return "Clicked";
  }
  return "Not found";
})()