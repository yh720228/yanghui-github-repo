const pptxgen = require('pptxgenjs');
const pptx = new pptxgen();

pptx.layout = 'LAYOUT_16x9';

// Helper function for overlay
const addOverlay = (slide) => {
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: '100%', h: '100%', fill: { color: '000000', transparency: 50 } });
};

// Slide 1: Cover
let slide1 = pptx.addSlide();
slide1.background = { path: 'https://sc02.alicdn.com/kf/Ae723bbe45af74c30b84488d561356fb0c.png' };
slide1.addText('GTI FORUM 2026', { x: 0.5, y: 3.5, w: '90%', fontSize: 48, bold: true, color: 'FFFFFF', fontFace: 'Helvetica' });
slide1.addText('THE CINEMATIC VISION', { x: 0.5, y: 4.3, w: '90%', fontSize: 28, color: '0047FF', fontFace: 'Helvetica', italic: true });
slide1.addText('Sovereign Intelligence & Collective Future', { x: 0.5, y: 4.8, w: '90%', fontSize: 20, color: 'FFFFFF', fontFace: 'Helvetica' });

// Slide 2: Strategic Insight I
let slide2 = pptx.addSlide();
slide2.background = { path: 'https://sc02.alicdn.com/kf/Aeba377eea0614d918d01d902e5c690df6.png' };
addOverlay(slide2);
slide2.addText('STRATEGIC INSIGHT I', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: '0047FF' });
slide2.addText('THE GREAT CONVERGENCE', { x: 0.5, y: 1.2, fontSize: 24, color: 'FFFFFF', bold: true });
slide2.addText('• AI and 6G are no longer separate trajectories but a single, fused reality.\n• Shifting the paradigm from "Technology as a Tool" to "Intelligence as an Environment."\n• Positioning GTI as the architect of the new digital landscape.', { x: 0.5, y: 2.5, w: 9, fontSize: 22, color: 'E0E0E0', lineSpacing: 35 });

// Slide 3: Strategic Insight II
let slide3 = pptx.addSlide();
slide3.background = { path: 'https://sc02.alicdn.com/kf/Aeba377eea0614d918d01d902e5c690df6.png' };
addOverlay(slide3);
slide3.addText('STRATEGIC INSIGHT II', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: '0047FF' });
slide3.addText('ELITE DIALOGUE & GLOBAL IMPACT', { x: 0.5, y: 1.2, fontSize: 24, color: 'FFFFFF', bold: true });
slide3.addText('• 90 Elite Guests: Global operators, tech executives, and industry visionaries.\n• Intimacy > Scale: Prioritizing deep networking over foot traffic.\n• Professional Networking: Creating a high-context environment for decision-makers.', { x: 0.5, y: 2.5, w: 9, fontSize: 22, color: 'E0E0E0', lineSpacing: 35 });

// Slide 4: Dual Themes Overview
let slide4 = pptx.addSlide();
slide4.background = { path: 'https://sc02.alicdn.com/kf/Aeba377eea0614d918d01d902e5c690df6.png' };
addOverlay(slide4);
slide4.addText('DUAL THEMES', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: '0047FF' });
slide4.addText('A BALANCED FUTURE', { x: 0.5, y: 1.2, fontSize: 24, color: 'FFFFFF', bold: true });
slide4.addText('Theme A: Sovereign Intelligence (Autonomy & Security)\nTheme B: Collective Future (Sustainability & Progress)', { x: 0.5, y: 2.5, w: 9, fontSize: 24, color: 'FFFFFF', bold: true });
slide4.addText('These themes form the "Nexus of Infinity," merging technical pulse with humanistic vision.', { x: 0.5, y: 3.8, w: 9, fontSize: 20, color: 'E0E0E0' });

// Slide 5: Theme A
let slide5 = pptx.addSlide();
slide5.background = { path: 'https://sc02.alicdn.com/kf/Af3a9af6301954319bf87d259bc94ae5eb.png' };
slide5.addText('THEME A', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: 'FFFFFF' });
slide5.addText('SOVEREIGN INTELLIGENCE', { x: 0.5, y: 1.2, fontSize: 28, color: '0047FF', bold: true });
slide5.addText('• Emphasizing security, autonomy, and strategic control.\n• The organic growth of collaborative intelligence.\n• Neural network motifs symbolizing deep connectivity.', { x: 0.5, y: 4.0, w: 9, fontSize: 20, color: 'FFFFFF', fill: { color: '000000', transparency: 60 } });

// Slide 6: Theme B
let slide6 = pptx.addSlide();
slide6.background = { path: 'https://sc02.alicdn.com/kf/A7956c035cc014187b4a225bfe941e449L.png' };
slide6.addText('THEME B', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: 'FFFFFF' });
slide6.addText('COLLECTIVE FUTURE', { x: 0.5, y: 1.2, fontSize: 28, color: '0047FF', bold: true });
slide6.addText('• Sustainability, inclusivity, and digital ethics.\n• Building a trusted and open AI ecosystem.\n• Crystalline textures representing transparency and solid foundations.', { x: 0.5, y: 4.0, w: 9, fontSize: 20, color: 'FFFFFF', fill: { color: '000000', transparency: 60 } });

// Slide 7: Stage Design
let slide7 = pptx.addSlide();
slide7.background = { path: 'https://sc02.alicdn.com/kf/Ac21094e59fc74278a6627cecd1878143S.png' };
slide7.addText('CINEMATIC STAGE DESIGN', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: 'FFFFFF' });
slide7.addText('THE LUMINOUS HORIZON', { x: 0.5, y: 1.2, fontSize: 24, color: '0047FF', bold: true });
slide7.addText('• 270-degree immersive LED screen.\n• Boutique Lounge setup replacing traditional rows.\n• Dynamic light-sync atmosphere for a living environment.', { x: 0.5, y: 4.2, w: 9, fontSize: 20, color: 'FFFFFF', fill: { color: '000000', transparency: 60 } });

// Slide 8: VIS
let slide8 = pptx.addSlide();
slide8.background = { path: 'https://sc02.alicdn.com/kf/Aeba377eea0614d918d01d902e5c690df6.png' };
addOverlay(slide8);
slide8.addText('VISUAL IDENTITY SYSTEM', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: '0047FF' });
slide8.addText('CINEMATIC V4 AESTHETIC', { x: 0.5, y: 1.2, fontSize: 24, color: 'FFFFFF', bold: true });
slide8.addText('• Palette: Obsidian Black & Prism Blue.\n• Texture: Deep shadows and vibrant light paths.\n• Typography: Bold minimalist sans-serif for international appeal.', { x: 0.5, y: 2.5, w: 9, fontSize: 22, color: 'E0E0E0', lineSpacing: 35 });

// Slide 9: Details
let slide9 = pptx.addSlide();
slide9.background = { path: 'https://sc02.alicdn.com/kf/A3a3107020c7d4781afddd0a1631584abZ.png' };
slide9.addText('MATERIAL CRAFTSMANSHIP', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: 'FFFFFF' });
slide9.addText('THE ART OF DETAIL', { x: 0.5, y: 1.2, fontSize: 24, color: '0047FF', bold: true });
slide9.addText('• Titanium Badges: 85x54mm laser-etched precision.\n• Aerospace-grade Aluminum housing for the Geneva Kit.\n• Defining luxury through "Material Intelligence."', { x: 0.5, y: 4.5, w: 9, fontSize: 20, color: 'FFFFFF', fill: { color: '000000', transparency: 60 } });

// Slide 10: Global Implementation
let slide10 = pptx.addSlide();
slide10.background = { path: 'https://sc02.alicdn.com/kf/Aeba377eea0614d918d01d902e5c690df6.png' };
addOverlay(slide10);
slide10.addText('GLOBAL IMPLEMENTATION', { x: 0.5, y: 0.5, fontSize: 36, bold: true, color: '0047FF' });
slide10.addText('THE GLOBAL LOOP', { x: 0.5, y: 1.2, fontSize: 24, color: 'FFFFFF', bold: true });
slide10.addText('• Tokyo: Innovation & 6G Hardware.\n• San Jose: Intelligence & AI Sovereignty.\n• Munich: Integration & Automotive Intelligence.\n• Geneva: Synthesis & The GTI Forum 2026 Main Event.', { x: 0.5, y: 2.5, w: 9, fontSize: 22, color: 'E0E0E0', lineSpacing: 35 });

// Slide 11: Vision
let slide11 = pptx.addSlide();
slide11.background = { path: 'https://sc02.alicdn.com/kf/Ae351818e9e1d4cab9acc77916768f085s.png' };
slide11.addText('DEFINING THE INFINITE FUTURE', { x: 0.5, y: 3.5, w: '90%', fontSize: 44, bold: true, color: 'FFFFFF', align: 'center' });
slide11.addText('Strategic Leadership | Unparalleled Experience | Global Impact', { x: 0.5, y: 4.5, w: '90%', fontSize: 20, color: '0047FF', align: 'center', bold: true });

// Slide 12: End
let slide12 = pptx.addSlide();
slide12.background = { path: 'https://sc02.alicdn.com/kf/Aeba377eea0614d918d01d902e5c690df6.png' };
addOverlay(slide12);
slide12.addText('THANK YOU', { x: 0.5, y: 3.5, w: '90%', fontSize: 60, bold: true, color: 'FFFFFF', align: 'center' });
slide12.addText('Let’s build the future of intelligence together.', { x: 0.5, y: 4.8, w: '90%', fontSize: 24, color: '0047FF', align: 'center' });

pptx.writeFile({ fileName: 'GTI_Forum_2026_Final_Proposal_Epic_Edition.pptx' })
    .then(fileName => console.log('PPT created: ' + fileName));
