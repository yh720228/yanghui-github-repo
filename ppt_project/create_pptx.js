const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');
// Path to html2pptx.js in skill directory
const html2pptxPath = '/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/agent-core/skills/pptx/scripts/html2pptx.js';
const html2pptx = require(html2pptxPath);

async function createPresentation() {
    const pptx = new pptxgen();
    pptx.layout = 'LAYOUT_16x9';
    pptx.author = 'Accio Work AI Assistant';
    pptx.title = '朝阳区智龄新邻项目汇报方案';

    const slidesDir = path.join(__dirname, 'slides');
    const slides = [
        'slide1.html', 'slide2.html', 'slide3.html', 'slide4.html',
        'slide5.html', 'slide6.html', 'slide7.html', 'slide8.html'
    ];

    for (const slideFile of slides) {
        const fullPath = path.join(slidesDir, slideFile);
        console.log(`Processing ${slideFile}...`);
        await html2pptx(fullPath, pptx);
    }

    const outputPath = '/Users/yanghui/Desktop/朝阳区智龄新邻项目汇报方案.pptx';
    await pptx.writeFile({ fileName: outputPath });
    console.log(`Presentation saved to ${outputPath}`);
}

createPresentation().catch(err => {
    console.error('Error creating presentation:', err);
    process.exit(1);
});
