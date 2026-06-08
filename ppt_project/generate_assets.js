const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const { FaRobot, FaWallet, FaHeart, FaHome, FaChartBar, FaUserFriends, FaBrain, FaIdCard, FaStore, FaTools, FaQuoteLeft } = require('react-icons/fa');

async function rasterizeIconPng(IconComponent, color, size = "256", filename) {
  const svgString = ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color: `#${color}`, size: size })
  );
  await sharp(Buffer.from(svgString)).png().toFile(filename);
  return filename;
}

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
  // Create backgrounds
  await createGradientBackground('ppt_project/assets/bg_dark.png', '#1A1A1A', '#2D2D2D');
  await createGradientBackground('ppt_project/assets/bg_gold_accent.png', '#BF9A4A', '#8C6A30');
  
  // Create icons (Gold color #BF9A4A)
  const icons = [
    { comp: FaRobot, name: 'ai' },
    { comp: FaWallet, name: 'wealth' },
    { comp: FaHeart, name: 'emotion' },
    { comp: FaHome, name: 'home' },
    { comp: FaChartBar, name: 'data' },
    { comp: FaUserFriends, name: 'community' },
    { comp: FaBrain, name: 'brain' },
    { comp: FaIdCard, name: 'id' },
    { comp: FaStore, name: 'store' },
    { comp: FaTools, name: 'tools' },
    { comp: FaQuoteLeft, name: 'quote' }
  ];

  for (const icon of icons) {
    await rasterizeIconPng(icon.comp, 'BF9A4A', '256', `ppt_project/assets/icon_${icon.name}.png`);
  }
  
  console.log('Assets generated successfully');
}

run().catch(console.error);
