(async () => {
    const results = [];
    const wait = (ms) => new Promise(r => setTimeout(r, ms));
    
    const jumpToPage = async (page) => {
        const input = document.querySelector('input[class*="pagination"], input[placeholder*="跳转"]');
        const btn = Array.from(document.querySelectorAll('button, span, a')).find(el => el.textContent === '确定');
        if (input && btn) {
            input.value = page;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            btn.click();
            return true;
        }
        return false;
    };

    const extractCurrentPage = () => {
        const tbodies = Array.from(document.querySelectorAll('tbody'));
        const pageData = [];
        tbodies.forEach(tbody => {
            const text = tbody.innerText;
            if (!text.includes('订单号')) return;
            
            const lines = text.split('\n').map(s => s.trim()).filter(s => s);
            
            // Line 0: "订单号： 4959547562002482922 天天特卖工厂"
            const orderLine = lines.find(l => l.includes('订单号：'));
            const orderNumber = orderLine ? orderLine.match(/订单号：\s*(\d+)/)?.[1] : '';
            const storeName = orderLine ? orderLine.replace(/订单号：\s*\d+\s*/, '').trim() : '';
            
            // Find price line
            const priceIndex = lines.findIndex(l => l.startsWith('¥'));
            const amount = priceIndex !== -1 ? lines[priceIndex].replace('¥', '').trim() : '';
            
            // Header and Type are usually after price
            const header = priceIndex !== -1 ? lines[priceIndex + 1] : '';
            const type = priceIndex !== -1 ? lines[priceIndex + 2] : '';
            
            // Date is usually after type
            const dateLine = lines.find(l => /\d{4}\.\d{2}\.\d{2}/.test(l));
            const invoicingDate = dateLine ? dateLine.match(/\d{4}\.\d{2}\.\d{2}/)?.[0] : '';
            
            // Product is usually before price
            const productDescription = priceIndex > 1 ? lines[priceIndex - 1] : '';

            pageData.push({
                orderNumber,
                storeName,
                productDescription,
                amount,
                invoiceHeader: header,
                invoiceType: type,
                invoicingDate
            });
        });
        return pageData;
    };

    // Jump to page 11
    await jumpToPage(11);
    await wait(5000);

    for (let p = 11; p <= 20; p++) {
        const data = extractCurrentPage();
        results.push(...data);
        
        // Find next page button
        const nextBtn = Array.from(document.querySelectorAll('button, a')).find(el => el.textContent.includes('下一页'));
        if (nextBtn && p < 20) {
            nextBtn.click();
            await wait(4000);
        } else if (p < 20) {
            break;
        }
    }

    // Filter by date range: 2023-03-01 to 2025-12-31
    const filteredResults = results.filter(item => {
        if (!item.invoicingDate) return false;
        const dateStr = item.invoicingDate.replace(/\./g, '-');
        return dateStr >= '2023-03-01' && dateStr <= '2025-12-31';
    });

    return {
        totalFound: results.length,
        totalFiltered: filteredResults.length,
        data: filteredResults
    };
})()