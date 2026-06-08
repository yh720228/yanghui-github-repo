
(async () => {
    function extractPage() {
        const data = [];
        const rows = Array.from(document.querySelectorAll('tr'));
        for (let i = 0; i < rows.length; i++) {
            const text = rows[i].innerText;
            if (text.includes('订单号：')) {
                const headerText = text;
                const orderId = (headerText.match(/订单号：\s*(\d+)/) || [])[1] || '';
                const parts = headerText.split('\n').map(p => p.trim()).filter(p => p);
                const shopName = parts[parts.length - 1] || '';
                
                const detailRow = rows[i + 1];
                if (detailRow) {
                    const cells = Array.from(detailRow.querySelectorAll('td'));
                    if (cells.length >= 6) {
                        data.push({
                            orderId,
                            shopName,
                            itemName: cells[0].innerText.replace(/\s+/g, ' ').trim(),
                            amount: cells[1].innerText.replace(/\s+/g, '').replace('¥', '').trim(),
                            title: cells[2].innerText.replace(/\s+/g, ' ').trim(),
                            type: cells[3].innerText.replace(/\s+/g, ' ').trim(),
                            date: cells[4].innerText.replace(/\s+/g, ' ').trim(),
                            status: cells[5].innerText.replace(/\s+/g, ' ').trim()
                        });
                    }
                }
                i++;
            }
        }
        return data;
    }

    async function toPage(p) {
        const input = document.querySelector('.next-pagination-jump-input input');
        const btn = document.querySelector('.next-pagination-jump-go');
        if (!input || !btn) return false;
        input.value = p;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
        btn.click();
        // Wait for table to change. We can check if the "emphasis" page number changes.
        for (let i = 0; i < 20; i++) {
            await new Promise(r => setTimeout(r, 500));
            const current = document.querySelector('.next-pagination-list .next-current');
            if (current && current.innerText.trim() == p) return true;
        }
        return false;
    }

    const allData = [];
    for (let p = 2; p <= 6; p++) {
        const navigated = await toPage(p);
        if (navigated) {
            const pageData = extractPage();
            allData.push(...pageData);
        } else {
            // If already on page p, just extract
            const current = document.querySelector('.next-pagination-list .next-current');
            if (current && current.innerText.trim() == p) {
                const pageData = extractPage();
                allData.push(...pageData);
            }
        }
    }
    return allResults = allData;
})()
