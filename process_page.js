(async () => {
  window.myResults = [];
  window.isDone = false;
  try {
    const headerRows = Array.from(document.querySelectorAll('tr.next-table-group-header'));
    for (let i = 0; i < headerRows.length; i++) {
      const header = headerRows[i];
      const dataRow = header.nextElementSibling;
      if (!dataRow) continue;
      const orderId = header.innerText.match(/订单号：\s*(\d+)/)?.[1] || 'unknown_' + i;
      const dateStr = Array.from(dataRow.querySelectorAll('td')).map(c => c.innerText).find(t => /\d{4}\.\d{2}\.\d{2}/.test(t));
      
      const viewBtn = Array.from(dataRow.querySelectorAll('button')).find(b => b.innerText.includes('查看发票'));
      if (viewBtn) {
        viewBtn.click();
        let imageUrl = null;
        for (let j = 0; j < 30; j++) {
          await new Promise(r => setTimeout(r, 100));
          const img = document.querySelector('.next-dialog-body img, .invoice-image img, .invoice-detail img');
          if (img && img.src && img.src.startsWith('http')) {
            imageUrl = img.src;
            break;
          }
        }
        window.myResults.push({ orderId, date: dateStr, imageUrl });
        const closeBtn = document.querySelector('.next-dialog-close');
        if (closeBtn) closeBtn.click();
        await new Promise(r => setTimeout(r, 300));
      }
    }
  } catch (e) {
    window.error = e.message;
  }
  window.isDone = true;
})()