(async () => {
  const findInShadow = (root, selector) => {
    let found = Array.from(root.querySelectorAll(selector));
    const all = root.querySelectorAll('*');
    for (const el of all) {
      if (el.shadowRoot) {
        found = found.concat(findInShadow(el.shadowRoot, selector));
      }
    }
    return found;
  };

  const videos = findInShadow(document, 'video');
  const results = videos.map(v => ({
    src: v.src,
    currentSrc: v.currentSrc,
    rect: v.getBoundingClientRect()
  }));

  // Also look for download links
  const links = findInShadow(document, 'a[href*=".mp4"], a[download]');
  results.push(...links.map(l => ({ href: l.href, text: l.innerText })));

  return results;
})()