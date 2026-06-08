(async () => {
  const results = [];
  const rows = Array.from(document.querySelectorAll('tbody tr.next-table-row'));
  
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const orderIdMatch = row.innerText.match(/订单号：\s*(\d+)/);
    const orderId = orderIdMatch ? orderIdMatch[1] : 'unknown_' + i;
    
    // Find the date cell. It's usually the 5th or 6th cell.
    // Based on snapshot, it's gridcell with text like "2026.05.28"
    const cells = Array.from(row.querySelectorAll('td'));
    const dateStr = cells.map(c => c.innerText).find(t => /\d{4}\.\d{2}\.\d{2}/.test(t));
    
    if (!dateStr) continue;
    
    // Convert date string to something comparable
    const dateVal = new Date(dateStr.replace(/\./g, '-'));
    const cutoff = new Date('2023-03-01');
    if (dateVal < cutoff) {
      console.log('Reached cutoff date:', dateStr);
      break;
    }

    // Find "查看发票" button
    const viewBtn = Array.from(row.querySelectorAll('button')).find(b => b.innerText.includes('查看发票'));
    if (!viewBtn) continue;

    viewBtn.click();
    
    // Wait for modal and image
    let imageUrl = null;
    for (let j = 0; j < 20; j++) { // 2 seconds timeout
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

    // Close modal
    const closeBtn = document.querySelector('.next-dialog-close');
    if (closeBtn) closeBtn.click();
    
    // Wait a bit before next row
    await new Promise(r => setTimeout(r, 300));
  }
  
  return results;
})()