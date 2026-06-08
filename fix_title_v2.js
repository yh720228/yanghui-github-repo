(async () => {
  const inputs = Array.from(document.querySelectorAll('input[type="text"]'));
  // The title input usually has a specific placeholder or is the first one in the form
  const titleInput = inputs.find(i => i.placeholder?.includes('例如') || i.id.includes('article_title') || i.parentElement.innerHTML.includes('标题'));
  
  if (titleInput) {
    titleInput.focus();
    titleInput.value = "The Future of Pet Parenting: Smart Tech for Your Furry Friends";
    titleInput.dispatchEvent(new Event('input', { bubbles: true }));
    titleInput.dispatchEvent(new Event('change', { bubbles: true }));
    
    // Also set visible
    const radios = Array.from(document.querySelectorAll('input[type="radio"]'));
    const visibleRadio = radios.find(r => r.value === 'VISIBLE' || r.id.includes('visible'));
    if (visibleRadio) visibleRadio.click();
    
    await new Promise(r => setTimeout(r, 1000));
    const saveBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('节省') || b.textContent.includes('Save'));
    if (saveBtn) saveBtn.click();
    
    return { success: true };
  }
  return { error: 'Title input not found' };
})()