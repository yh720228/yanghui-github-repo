(async () => {
  const keywords = ["Jinan", "暨南", "1961", "Japan", "日本", "Ma On Shan", "馬鞍山"];
  const results = [];
  const text = document.body.innerText;
  keywords.forEach(k => {
    if (text.includes(k)) results.push(k);
  });
  return results;
})()