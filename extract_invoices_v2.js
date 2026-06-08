(async () => {
  const results = [];
  const headerRows = Array.from(document.querySelectorAll('tr.next-table-group-header'));
  
  for (let i = 0; i < headerRows.length; i++) {
    const header = headerRows[i];
    const orderIdMatch = header.innerText.match(/订单号：\s*(\d+)/);
    const orderId = orderIdMatch ? orderIdMatch[1] : 'unknown_' + i;
    
    const dataRow = header.nextElementSibling;
    if (!dataRow) continue;
    
    const cells = Array.from(dataRow.querySelectorAll('td'));
    const dateStr = cells.map(c => c.innerText).find(t => /\d{4}\.\d{2}\.\d{2}/.test(t));
    
    if (!dateStr) continue;
    
    const dateVal = new Date(dateStr.replace(/\./g, '-'));
    const cutoff = new Date('2023-03-01');
    if (dateVal < cutoff) continue;

    const viewBtn = Array.from(dataRow.querySelectorAll('button')).find(b => b.innerText.includes('查看发票'));
    if (!viewBtn) continue;

    viewBtn.click();
    
    let imageUrl = null;
    for (let j = 0; j < 30; j++) {
      await new Promise(r => setTimeout(r, 100));
      const img = document.querySelector('.next-dialog-body img, .invoice-image img, .invoice-detail img');
      if (img && img.src && !img.src.includes('placeholder')) {
        imageUrl = img.src;
        break;
      }
    }

    if (imageUrl) {
      results.push({ orderId, date: dateStr, imageUrl });
    }

    const closeBtn = document.querySelector('.next-dialog-close');
    if (closeBtn) closeBtn.click();
    
    await new Promise(r => setTimeout(r, 400));
  }
  
  return results;
})()