(async () => {
  const items = Array.from(document.querySelectorAll('.asset-item-container'));
  const data = items.map(item => {
    const promptEl = item.querySelector('.asset-item-prompt-content');
    const prompt = promptEl ? promptEl.innerText.trim() : '';
    const dateEl = item.closest('.asset-group-container')?.querySelector('.asset-group-header-title');
    const date = dateEl ? dateEl.innerText.trim() : '';
    return { prompt, date, ref: item.id };
  });
  return { __result: data };
})()