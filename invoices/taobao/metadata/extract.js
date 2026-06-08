
(async () => {
    const results = [];
    const labels = Array.from(document.querySelectorAll('*')).filter(el => 
        el.textContent.trim() === '订单号：' && el.children.length === 0
    );
    
    for (const label of labels) {
        try {
            // Label's parent or grandparent should contain the order ID
            const orderHeader = label.closest('div[role="row"], tr') || label.parentElement.closest('div');
            const orderId = orderHeader.textContent.replace('订单号：', '').trim().split(/\s+/)[0];
            const shopName = orderHeader.textContent.replace(/订单号：\s*\d+/, '').trim();
            
            // The details row is usually the next sibling of the order header's parent or similar
            // Looking at snapshot: rowgroup has two rows.
            const rowGroup = orderHeader.parentElement;
            const detailRow = rowGroup.querySelectorAll('div[role="row"], tr')[1];
            
            if (detailRow) {
                const cells = Array.from(detailRow.querySelectorAll('div[role="gridcell"], td'));
                results.push({
                    orderId: orderId,
                    shopName: shopName,
                    itemName: cells[0] ? cells[0].textContent.trim() : '',
                    amount: cells[1] ? cells[1].textContent.trim().replace('¥', '').trim() : '',
                    invoiceTitle: cells[2] ? cells[2].textContent.trim() : '',
                    invoiceType: cells[3] ? cells[3].textContent.trim() : '',
                    invoiceDate: cells[4] ? cells[4].textContent.trim() : '',
                    status: cells[5] ? cells[5].textContent.trim().split(/\s+/)[0] : ''
                });
            }
        } catch (e) {}
    }
    return results;
})()
