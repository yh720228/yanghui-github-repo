(async () => {
  const findAndClick = (text) => {
    const el = Array.from(document.querySelectorAll('button, div, span, p')).find(e => e.innerText.includes(text) && e.offsetParent !== null);
    if (el) {
      el.click();
      return true;
    }
    return false;
  };

  const results = {
    found10s: findAndClick('10s'),
    found16_9: findAndClick('16:9'),
    foundHigh: findAndClick('高画质') || findAndClick('High Quality')
  };

  return { __result: results };
})()