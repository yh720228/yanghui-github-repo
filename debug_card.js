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

  // Find the parent that looks like a card
  let card = el;
  while (card && card.scrollHeight < 100) {
    card = card.parentElement;
  }

  // Find all buttons and links in this card
  const buttons = Array.from(card.querySelectorAll('button, a')).map(b => ({
    tag: b.tagName,
    text: b.innerText,
    title: b.title,
    href: b.href || null,
    className: b.className
  }));

  return { found: true, cardHtml: card.innerHTML.substring(0, 500), buttons: buttons };
})()