const pptxgen = require('pptxgenjs');
const pptx = new pptxgen();

pptx.layout = 'LAYOUT_16x9';

// V5 Visual Specs
const COLORS = {
    TITANIUM_BG: '2C3E50', // Titanium Blue-Grey base
    GTI_BLUE: '0047FF',
    GLASS_FILL: 'FFFFFF',
    GLASS_OPACITY: 15,
    TEXT_WHITE: 'FFFFFF',
    TEXT_GREY: 'B0BEC5'
};

const FONTS = {
    MAIN: 'Helvetica Light',
    BOLD: 'Helvetica'
};

// Helper: Add Glassmorphism Card
const addGlassCard = (slide, opts) => {
    slide.addShape(pptx.ShapeType.rect, {
        x: opts.x || 0.5,
        y: opts.y || 1.5,
        w: opts.w || 9,
        h: opts.h || 4,
        fill: { color: COLORS.GLASS_FILL, transparency: COLORS.GLASS_OPACITY },
        line: { color: 'FFFFFF', transparency: 60, pt: 1 }
    });
};

// Helper: Standard Slide Header
const addHeader = (slide, title, subtitle) => {
    slide.addText(title, {
        x: 0.5, y: 0.4, w: '90%',
        fontSize: 32, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN,
        charSpacing: 2
    });
    if (subtitle) {
        slide.addText(subtitle, {
            x: 0.5, y: 0.9, w: '90%',
            fontSize: 18, color: COLORS.GTI_BLUE, fontFace: FONTS.MAIN,
            italic: true
        });
    }
};

// Slide 1: Cover
let slide1 = pptx.addSlide();
slide1.background = { path: 'https://sc02.alicdn.com/kf/A72c0e91d1f4c4d07ba47341627869cccJ.png' };
slide1.addText('GTI FORUM 2026', {
    x: 0.5, y: 3.2, w: '90%',
    fontSize: 54, bold: true, color: COLORS.TEXT_WHITE, fontFace: FONTS.BOLD,
    charSpacing: 4
});
slide1.addText('PHYSIOLOGY-LEVEL COMFORT VISION', {
    x: 0.5, y: 4.1, w: '90%',
    fontSize: 24, color: COLORS.GTI_BLUE, fontFace: FONTS.MAIN,
    charSpacing: 2
});
slide1.addText('Sovereign Intelligence & Collective Future | Geneva, Switzerland', {
    x: 0.5, y: 4.7, w: '90%',
    fontSize: 16, color: COLORS.TEXT_GREY, fontFace: FONTS.MAIN
});

// Slide 2: Strategic Context
let slide2 = pptx.addSlide();
slide2.background = { path: 'https://sc02.alicdn.com/kf/Ade11dcf672f5482a914a63957fdb4ecbt.png' };
// Content is baked into image preview, but we layer the text for "pixel-level integration"
addHeader(slide2, 'STRATEGIC CONTEXT', 'Global Leadership Positioning');
addGlassCard(slide2, { x: 0.5, y: 1.5, w: 4, h: 3 });
slide2.addText('• Global Outlook: AI & 6G Fusion\n• Market Shifts: Intelligence as Environment\n• Elite Dialogue: 90 Exclusive Guests', {
    x: 0.7, y: 1.8, w: 3.6, fontSize: 18, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, lineSpacing: 30
});

// Slide 3: Project Architecture
let slide3 = pptx.addSlide();
slide3.background = { path: 'https://sc02.alicdn.com/kf/Aea027c55d940442fb88aeb5da6844395a.png' };
addHeader(slide3, 'PROJECT ARCHITECTURE', 'Global Connectivity & Scalable Infrastructure');
addGlassCard(slide3, { x: 5.5, y: 3.5, w: 4, h: 2 });
slide3.addText('Distributed Node Network\nHybrid Cloud Integration\nEnd-to-End Encryption', {
    x: 5.7, y: 3.8, w: 3.6, fontSize: 18, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, lineSpacing: 25
});

// Slide 4: Design Philosophy
let slide4 = pptx.addSlide();
slide4.background = { path: 'https://sc02.alicdn.com/kf/A92b98ea137cd4a9994463d7355e06bdco.png' };
addHeader(slide4, 'DESIGN PHILOSOPHY', 'The Symphony of Intelligence');
addGlassCard(slide4, { x: 0.5, y: 3.5, w: 3.5, h: 2 });
slide4.addText('Adaptability | Elegance\nPrecision | Biomimicry', {
    x: 0.7, y: 3.8, w: 3.1, fontSize: 20, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, align: 'center'
});

// Slide 5: Dual Themes
let slide5 = pptx.addSlide();
slide5.background = { color: '1A1A1A' }; // Placeholder for gradient if image missing
addHeader(slide5, 'DUAL THEMES', 'A Balanced Future');
addGlassCard(slide5, { x: 0.5, y: 1.5, w: 4.3, h: 3.5 });
slide5.addText('Theme A: Sovereign Intelligence', { x: 0.7, y: 1.8, fontSize: 22, color: COLORS.GTI_BLUE, fontFace: FONTS.BOLD });
slide5.addText('Focusing on security, autonomy, and the strategic control of digital assets.', { x: 0.7, y: 2.3, w: 3.9, fontSize: 16, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN });

addGlassCard(slide5, { x: 5.2, y: 1.5, w: 4.3, h: 3.5 });
slide5.addText('Theme B: Collective Future', { x: 5.4, y: 1.8, fontSize: 22, color: COLORS.GTI_BLUE, fontFace: FONTS.BOLD });
slide5.addText('Highlighting the collaborative, inclusive, and sustainable impact of 5G/6G.', { x: 5.4, y: 2.3, w: 3.9, fontSize: 16, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN });

// Slide 6: Theme A Deep Dive
let slide6 = pptx.addSlide();
slide6.background = { path: 'https://sc02.alicdn.com/kf/A002365902339464194bbf350d9c12fc55.png' };
addHeader(slide6, 'THEME A', 'Integrated Intelligence, Open Source for Good');
addGlassCard(slide6, { x: 0.5, y: 4.2, w: 9, h: 1.3 });
slide6.addText('Visual Metaphor: Neural networks merging with clean digital grids. Soft glowing light, matte glass textures, futuristic and non-aggressive.', {
    x: 0.7, y: 4.4, w: 8.6, fontSize: 16, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, align: 'center'
});

// Slide 7: Theme B Deep Dive
let slide7 = pptx.addSlide();
slide7.background = { path: 'https://sc02.alicdn.com/kf/A77a27ced82cf49bd9b6578496faf6719B.png' };
addHeader(slide7, 'THEME B', 'Building a Ubiquitous, Trusted & Open AI Ecosystem');
addGlassCard(slide7, { x: 0.5, y: 4.2, w: 9, h: 1.3 });
slide7.addText('Visual Metaphor: Interlocking hexagonal layers representing security and connection. Deep blue to cyan gradients, architectural perspective.', {
    x: 0.7, y: 4.4, w: 8.6, fontSize: 16, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, align: 'center'
});

// Slide 8: Immersive Interaction
let slide8 = pptx.addSlide();
slide8.background = { path: 'https://sc02.alicdn.com/kf/Ae6f80c3884f44f8dbb0a1c0a6b38782c1.png' };
addHeader(slide8, 'IMMERSIVE INTERACTION', 'The Luminous Horizon');
addGlassCard(slide8, { x: 6.5, y: 1.5, w: 3, h: 3 });
slide8.addText('• 270° Curved LED\n• Gesture Control\n• Neural Interspace\n• Real-time Sync', {
    x: 6.7, y: 1.8, w: 2.6, fontSize: 18, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, lineSpacing: 35
});

// Slide 9: Atmospheric Lighting
let slide9 = pptx.addSlide();
slide9.background = { path: 'https://sc02.alicdn.com/kf/Aff14d52dca67491b8a0e5fb4cdb71c2fD.png' };
addHeader(slide9, 'ATMOSPHERIC LIGHTING', 'Lounge-style Elite Dialogue');
addGlassCard(slide9, { x: 0.5, y: 4.2, w: 9, h: 1.3 });
slide9.addText('Programmable overhead light bars sync with speaker rhythm. Soft, indirect floor lighting maintains a premium club atmosphere.', {
    x: 0.7, y: 4.4, w: 8.6, fontSize: 16, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, align: 'center'
});

// Slide 10: Technical Excellence
let slide10 = pptx.addSlide();
slide10.background = { path: 'https://sc02.alicdn.com/kf/A7e87cce254e4491a8c860ba8d68ce777z.png' };
addHeader(slide10, 'TECHNICAL EXCELLENCE', 'Material Intelligence & Digital Continuity');
addGlassCard(slide10, { x: 0.5, y: 4.2, w: 9, h: 1.3 });
slide10.addText('Modular Microservices | Zero Trust Framework | AI/ML Adoption | Edge Computing', {
    x: 0.7, y: 4.5, w: 8.6, fontSize: 18, color: COLORS.TEXT_WHITE, fontFace: FONTS.BOLD, align: 'center'
});

// Slide 11: Material Craftsmanship
let slide11 = pptx.addSlide();
slide11.background = { path: 'https://sc02.alicdn.com/kf/A36a9894f2bd845cb9ef14a87e89309193.png' };
addHeader(slide11, 'MATERIAL CRAFTSMANSHIP', 'The Geneva Kit');
addGlassCard(slide11, { x: 0.5, y: 4.2, w: 9, h: 1.3 });
slide11.addText('Titanium Badges (85x54mm) | GaN Fast Chargers | Eco-friendly Canvas Tote | Handcrafted Geneva Chocolates', {
    x: 0.7, y: 4.5, w: 8.6, fontSize: 16, color: COLORS.TEXT_WHITE, fontFace: FONTS.MAIN, align: 'center'
});

// Slide 12: Vision & End
let slide12 = pptx.addSlide();
slide12.background = { path: 'https://sc02.alicdn.com/kf/Ae351818e9e1d4cab9acc77916768f085s.png' };
slide12.addText('DEFINING THE INFINITE FUTURE', {
    x: 0.5, y: 3.5, w: '90%', fontSize: 44, bold: true, color: COLORS.TEXT_WHITE, fontFace: FONTS.BOLD, align: 'center'
});
slide12.addText('Strategic Leadership | Unparalleled Experience | Global Impact', {
    x: 0.5, y: 4.5, w: '90%', fontSize: 20, color: COLORS.GTI_BLUE, fontFace: FONTS.MAIN, align: 'center', bold: true
});
slide12.addText('THANK YOU', {
    x: 0.5, y: 5.2, w: '90%', fontSize: 18, color: COLORS.TEXT_GREY, fontFace: FONTS.MAIN, align: 'center'
});

pptx.writeFile({ fileName: 'GTI_Forum_2026_Final_Proposal_V5_Comfort_Edition.pptx' })
    .then(fileName => console.log('Final V5 PPT created: ' + fileName))
    .catch(err => console.error(err));
