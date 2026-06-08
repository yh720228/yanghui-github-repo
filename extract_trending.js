(() => {
  const repos = Array.from(document.querySelectorAll('article.Box-row'));
  return repos.map(repo => {
    const titleLink = repo.querySelector('h2 a');
    const name = titleLink ? titleLink.innerText.trim().replace(/\s+/g, '') : '';
    const url = titleLink ? 'https://github.com' + titleLink.getAttribute('href') : '';
    const desc = repo.querySelector('p')?.innerText.trim() || '';
    const starsTodayText = repo.querySelector('span.d-inline-block.float-sm-right')?.innerText.trim() || '';
    const starsToday = parseInt(starsTodayText.replace(/,/g, '').match(/\d+/)?.[0] || '0');
    return { name, desc, url, starsToday, starsTodayText };
  });
})()