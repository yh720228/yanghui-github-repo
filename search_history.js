(async () => {
  const dialogs = Array.from(document.querySelectorAll('.complementary *')).filter(el => el.innerText && el.innerText.includes('未命名对话'));
  const results = [];
  for (let i = 0; i < dialogs.length; i++) {
    const dialog = dialogs[i];
    dialog.click();
    await new Promise(r => setTimeout(r, 1000));
    const content = document.body.innerText;
    if (content.includes('数字化觉醒') || content.includes('博物馆') || content.includes('代码')) {
      results.push({ index: i, text: "Found matching content" });
      break;
    }
  }
  return results;
})()