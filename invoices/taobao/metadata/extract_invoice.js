
(async () => {
    const table = document.querySelector('table');
    if (!table) return [];
    
    const rows = Array.from(table.querySelectorAll('tr'));
    const results = [];
    let currentOrder = null;

    for (const row of rows) {
        if (row.classList.contains('next-table-group-header')) {
            const text = row.innerText;
            const orderIdMatch = text.match(/订单号：\s*(\d+)/);
            const orderId = orderIdMatch ? orderIdMatch[1] : '';
            // Shop name is usually after the order id
            const shopName = text.split('\n').pop().trim();
            currentOrder = { orderId, shopName };
        } else if (row.querySelectorAll('td').length >= 5) {
            const cells = Array.from(row.querySelectorAll('td'));
            if (cells.length > 0) {
                results.push({
                    orderId: currentOrder ? currentOrder.orderId : '',
                    shopName: currentOrder ? currentOrder.shopName : '',
                    itemDescription: cells[0]?.innerText.trim() || '',
                    amount: cells[1]?.innerText.replace(/\n/g, '').trim() || '',
                    invoiceTitle: cells[2]?.innerText.trim() || '',
                    invoiceType: cells[3]?.innerText.trim() || '',
                    date: cells[4]?.innerText.trim() || '',
                    status: cells[5]?.innerText.split('\n')[0].trim() || ''
                });
            }
        }
    }
    return results;
})()
