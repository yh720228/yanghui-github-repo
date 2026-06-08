
(async function() {
    const allData = [];
    const dateStart = new Date('2023-03-01');
    const dateEnd = new Date('2025-12-31');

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
                        const dateStr = cells[4].innerText.replace(/\s+/g, ' ').trim();
                        const itemDate = new Date(dateStr.replace(/\./g, '-'));
                        
                        if (itemDate >= dateStart && itemDate <= dateEnd) {
                            data.push({
                                orderId,
                                shopName,
                                itemName: cells[0].innerText.replace(/\s+/g, ' ').trim(),
                                amount: cells[1].innerText.replace(/\s+/g, '').replace('¥', '').trim(),
                                title: cells[2].innerText.replace(/\s+/g, ' ').trim(),
                                type: cells[3].innerText.replace(/\s+/g, ' ').trim(),
                                date: dateStr,
                                status: cells[5].innerText.replace(/\s+/g, ' ').trim()
                            });
                        }
                    }
                }
                i++;
            }
        }
        return data;
    }

    async function toPage(p) {
        const btns = Array.from(document.querySelectorAll('.next-pagination-list button, .next-pagination-list .next-pagination-item'));
        const targetBtn = btns.find(b => b.innerText.trim() == p);
        if (targetBtn) {
            targetBtn.click();
        } else {
            const input = document.querySelector('.next-pagination-jump-input input');
            const btn = document.querySelector('.next-pagination-jump-go');
            if (input && btn) {
                input.value = p;
                input.dispatchEvent(new Event('input', { bubbles: true }));
                input.dispatchEvent(new Event('change', { bubbles: true }));
                btn.click();
            } else {
                return false;
            }
        }
        
        for (let i = 0; i < 20; i++) {
            await new Promise(r => setTimeout(r, 500));
            const current = document.querySelector('.next-pagination-list .next-current') || document.querySelector('.next-pagination-item.next-current');
            if (current && current.innerText.trim() == p) return true;
        }
        return false;
    }

    await toPage('1');
    for (let p = 2; p <= 6; p++) {
        const ok = await toPage(p.toString());
        if (ok) {
            allData.push(...extractPage());
        }
    }
    return allData;
})();
