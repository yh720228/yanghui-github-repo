(async () => {
  const getSettings = () => {
    const texts = Array.from(document.querySelectorAll('*')).map(e => e.innerText).filter(t => t && t.length < 50);
    return texts;
  };
  return { __result: getSettings() };
})()