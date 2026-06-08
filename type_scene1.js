(async () => {
  const inputs = Array.from(document.querySelectorAll('input'));
  const historySearch = inputs.find(i => {
    const parent = i.closest('div');
    return parent && (parent.innerText.includes('历史') || parent.innerText.includes('History'));
  }) || inputs.find(i => i.placeholder && (i.placeholder.includes('搜索') || i.placeholder.includes('Search')));
  
  if (historySearch) {
    historySearch.value = 'Scene 1';
    historySearch.dispatchEvent(new Event('input', { bubbles: true }));
    historySearch.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    return "Typed Scene 1";
  }
  return "Input not found";
})()