(() => {
  const el = document.getElementById(':r1g:');
  if (!el) return "Input not found";
  el.focus();
  el.value = 'Hugo Essentials™ Trendy Two Piece Set';
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  el.blur();
  return "Input value set and events dispatched (sync)";
})()
