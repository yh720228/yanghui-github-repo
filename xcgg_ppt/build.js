const pptxgen = require('pptxgenjs');
const html2pptx = require('./html2pptx_local.js');
const path = require('path');

const SLIDES_DIR = path.join(__dirname, 'slides');
const OUTPUT = path.join(__dirname, '乡村硅谷_项目简介.pptx');

const slides = [
  'slide01_cover.html',
  'slide02_global_cert.html',
  'slide03_overview.html',
  'slide04_dev_base.html',
  'slide05_opc.html',
  'slide06_tech_equity.html',
  'slide07_roi.html',
  'slide08_replication.html',
  'slide09_vision.html',
];

async function build() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.title = '乡村硅谷 · 项目简介';
  pptx.subject = '互联网封闭开发 · OPC孵化 · 技术平权';
  pptx.author = '杨辉 · 乡村硅谷';

  for (const slideFile of slides) {
    const htmlPath = path.join(SLIDES_DIR, slideFile);
    console.log(`Processing: ${slideFile}`);
    try {
      await html2pptx(htmlPath, pptx);
      console.log(`  OK`);
    } catch (e) {
      console.error(`  ERROR in ${slideFile}:`, e.message);
      process.exit(1);
    }
  }

  await pptx.writeFile({ fileName: OUTPUT });
  console.log(`\nPPTX saved: ${OUTPUT}`);
}

build().catch(err => {
  console.error('Build failed:', err);
  process.exit(1);
});
