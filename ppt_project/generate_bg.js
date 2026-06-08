const sharp = require('sharp');

async function createGradientBackground(filename, color1, color2) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="562.5">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color1}"/>
        <stop offset="100%" style="stop-color:${color2}"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(filename);
}

async function run() {
  await createGradientBackground('ppt_project/assets/bg_dark.png', '#1A1A1A', '#2D2D2D');
  await createGradientBackground('ppt_project/assets/accent.png', '#BF9A4A', '#8C6A30');
  console.log('Background generated');
}

run().catch(console.error);
