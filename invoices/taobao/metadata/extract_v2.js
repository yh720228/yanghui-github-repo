(() => {
  const results = [];
  const rows = Array.from(document.querySelectorAll('tr'));
  
  for (let i = 0; i < rows.length; i++) {
    const rowText = rows[i].innerText;
    if (rowText.includes('订单号：')) {
      const orderId = rowText.match(/订单号：\s*(\d+)/)?.[1] || '';
      const nextRow = rows[i + 1];
      if (nextRow) {
        const cells = Array.from(nextRow.querySelectorAll('td, .gridcell'));
        // Based on snapshot, cells are: Item, Amount, Title, Type, Date, Status, Action
        // itemName is in cell 0 or has an img
        const itemName = nextRow.querySelector('td:nth-child(1), .gridcell:nth-child(1)')?.innerText.trim() || '';
        const amount = nextRow.querySelector('td:nth-child(2), .gridcell:nth-child(2)')?.innerText.trim() || '';
        const date = nextRow.querySelector('td:nth-child(5), .gridcell:nth-child(5)')?.innerText.trim() || '';
        
        if (orderId && itemName && date) {
          results.push({ orderId, itemName, amount, date });
        }
      }
    }
  }
  return results;
})()