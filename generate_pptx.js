const pptxgen = require('pptxgenjs');
const pptx = new pptxgen();

// Slide 1: Title
let slide1 = pptx.addSlide();
slide1.background = { path: 'https://sc02.alicdn.com/kf/A9c165e04ac25452694df1f6a332eea78d.png' };
slide1.addText('GTI FORUM 2026', { x: 0.5, y: 3.5, w: '90%', fontSize: 44, bold: true, color: 'FFFFFF', align: 'left' });
slide1.addText('THE CINEMATIC VISION', { x: 0.5, y: 4.2, w: '90%', fontSize: 24, color: '0047FF', align: 'left' });

// Slide 2: Strategic Insight
let slide2 = pptx.addSlide();
slide2.addText('STRATEGIC INSIGHT', { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: '0047FF' });
slide2.addText('- AI & 6G Fusion\n- Environment over Tool\n- Global Leadership Positioning\n- Targeted Elite Dialogue (90 Guests)', { x: 0.5, y: 1.5, w: 8, fontSize: 20, color: '333333' });

// Slide 3: Dual Themes
let slide3 = pptx.addSlide();
slide3.addText('DUAL THEMES', { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: '0047FF' });
slide3.addText('SOVEREIGN INTELLIGENCE VS. COLLECTIVE FUTURE', { x: 0.5, y: 1.5, fontSize: 24, bold: true });
slide3.addText('A: Autonomy & Security\nB: Sustainability & Progress', { x: 0.5, y: 2.2, fontSize: 18 });

// Slide 4: VIS
let slide4 = pptx.addSlide();
slide4.addText('VISUAL IDENTITY SYSTEM', { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: '0047FF' });
slide4.addText('Obsidian Black & Prism Blue\nMinimalist Aesthetic\nLight & Shadow Interplay', { x: 0.5, y: 1.5, fontSize: 20 });

// Slide 5: Stage Design
let slide5 = pptx.addSlide();
slide5.background = { path: 'https://sc02.alicdn.com/kf/A68a341ca397c4030a448dd62960ae792t.png' };
slide5.addText('CINEMATIC STAGE DESIGN', { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: 'FFFFFF' });
slide5.addText('270-degree Immersive LED\nBoutique Lounge Setup\nDynamic Light-Sync Atmosphere', { x: 0.5, y: 4.5, fontSize: 20, color: 'FFFFFF' });

// Slide 6: Craftsmanship
let slide6 = pptx.addSlide();
slide6.background = { path: 'https://sc02.alicdn.com/kf/A1c84755b21814360a0b6b31788c951a1U.png' };
slide6.addText('MATERIAL CRAFTSMANSHIP', { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: 'FFFFFF' });
slide6.addText('Titanium Badges | 85x54mm\nAerospace-grade Aluminum\nLaser-etched Precision', { x: 0.5, y: 4.5, fontSize: 20, color: 'FFFFFF' });

// Slide 7: Implementation
let slide7 = pptx.addSlide();
slide7.addText('GLOBAL IMPLEMENTATION', { x: 0.5, y: 0.5, fontSize: 32, bold: true, color: '0047FF' });
slide7.addText('Tokyo: Innovation\nSan Jose: Intelligence\nMunich: Integration\nGeneva: Synthesis', { x: 0.5, y: 1.5, fontSize: 20 });

// Slide 8: Vision
let slide8 = pptx.addSlide();
slide8.background = { path: 'https://sc02.alicdn.com/kf/A52d6b640f5af489e95ebb27b46f0060ee.png' };
slide8.addText('DEFINING THE INFINITE FUTURE', { x: 0.5, y: 3.5, w: '90%', fontSize: 36, bold: true, color: 'FFFFFF', align: 'center' });

pptx.writeFile({ fileName: 'GTI_Forum_2026_Final_Cinematic_Proposal.pptx' })
    .then(fileName => console.log('PPT created: ' + fileName));
