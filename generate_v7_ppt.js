const PptxGenJS = require("pptxgenjs");

let pptx = new PptxGenJS();
pptx.layout = "LAYOUT_16x9";

// Common Styles
const DARK_BG = "0A0A0A";
const TITANIUM_GRAY = "CCCCCC";
const DEEP_BLUE = "002060";
const ACCENT_BLUE = "0047FF";

// Slide 1: Cover (V7)
let slide1 = pptx.addSlide();
slide1.background = { path: "https://sc02.alicdn.com/kf/A622fce9eff7a46e88fbeddd67ef2168ca.png" };
slide1.addText("GTI FORUM 2026", { x: 0.5, y: 3.5, w: 9, fontSize: 54, bold: true, color: "FFFFFF", fontFace: "Arial Black", align: "center" });
slide1.addText("Sovereign Intelligence & Collective Future", { x: 0.5, y: 4.5, w: 9, fontSize: 24, color: "FFFFFF", align: "center" });
slide1.addText("GENEVA, SWITZERLAND | JULY 2026", { x: 0.5, y: 5.2, w: 9, fontSize: 14, color: TITANIUM_GRAY, align: "center" });

// Slide 2: Strategic Methodology (V7)
let slide2 = pptx.addSlide();
slide2.background = { path: "https://sc02.alicdn.com/kf/Ab3b11eeaf0fd47499803fadbce74e500I.png" };
slide2.addText("STRATEGIC METHODOLOGY", { x: 0.5, y: 0.5, w: 9, fontSize: 32, bold: true, color: "FFFFFF" });
slide2.addText("A 12-Month Global Journey of Innovation and Synthesis", { x: 0.5, y: 1.0, w: 9, fontSize: 16, color: TITANIUM_GRAY });

// Slide 3: Project Background
let slide3 = pptx.addSlide();
slide3.background = { color: DARK_BG };
slide3.addText("01. PROJECT BACKGROUND", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: ACCENT_BLUE });
slide3.addText("Positioning GTI at the Heart of Global Digital Governance", { x: 0.5, y: 1.0, w: 9, fontSize: 18, color: "FFFFFF" });
slide3.addText("• Part of the AI for Good Global Summit (Geneva)\n• Collaboration with China Mobile & ITU\n• Targeting 90 Global Operators and Industry Leaders", { x: 0.5, y: 2.0, w: 8, fontSize: 20, color: "FFFFFF", lineSpacing: 35 });

// Slide 4: Core Objectives
let slide4 = pptx.addSlide();
slide4.background = { color: DARK_BG };
slide4.addText("02. CORE OBJECTIVES", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: ACCENT_BLUE });
slide4.addText("Driving the Future of Connectivity & AI", { x: 0.5, y: 1.0, w: 9, fontSize: 18, color: "FFFFFF" });
slide4.addText("• Intelligence Everywhere: AI-Driven Future of Connectivity\n• Boutique Experience: Moving from 'Mass' to 'Elite'\n• Global Impact: Sustainable Development Goals (SDGs)", { x: 0.5, y: 2.0, w: 8, fontSize: 20, color: "FFFFFF", lineSpacing: 35 });

// Slide 5: Dual Themes Deep Dive
let slide5 = pptx.addSlide();
slide5.background = { color: DARK_BG };
slide5.addText("03. DUAL THEMES", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: ACCENT_BLUE });
slide5.addText("The Nexus of Infinity", { x: 0.5, y: 1.0, w: 9, fontSize: 18, color: "FFFFFF" });
slide5.addText("Theme A: Sovereign Intelligence\n• Security, Autonomy, and Strategic Control", { x: 0.5, y: 2.5, w: 4, fontSize: 20, color: "FFFFFF", bold: true });
slide5.addText("Theme B: Collective Future\n• Inclusivity, Sustainability, and Global Collaboration", { x: 5.0, y: 2.5, w: 4, fontSize: 20, color: "FFFFFF", bold: true });

// Slide 6: Visual Identity Concept (V7 DNA)
let slide6 = pptx.addSlide();
slide6.background = { color: DARK_BG };
slide6.addText("04. VISUAL IDENTITY", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: ACCENT_BLUE });
slide6.addText("The 'Digital Megastructure' Philosophy", { x: 0.5, y: 1.0, w: 9, fontSize: 18, color: "FFFFFF" });
slide6.addText("• Palette: Deep Space Blue & Titanium Gray\n• Texture: Solid Geometric Volume & Atmospheric Lighting\n• Standard: International 4A Cinematic Consistency", { x: 0.5, y: 2.0, w: 8, fontSize: 20, color: "FFFFFF", lineSpacing: 35 });

// Slide 7: Main Forum Experience
let slide7 = pptx.addSlide();
slide7.background = { path: "https://sc02.alicdn.com/kf/A2c6670ee01d847d6b603de26922cb188m.png" };
slide7.addText("05. MAIN FORUM HALL", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: "FFFFFF" });

// Slide 8: Stage Design (270-degree Screen)
let slide8 = pptx.addSlide();
slide8.background = { path: "https://sc02.alicdn.com/kf/A1dbb4d1183ed45438ea58ff3147dc891e.png" };
slide8.addText("06. THE LUMINOUS HORIZON", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: "FFFFFF" });

// Slide 9: Material Detail - Badge
let slide9 = pptx.addSlide();
slide9.background = { path: "https://sc02.alicdn.com/kf/A0940d9464ebb4005beb35ff74ee5b1aav.png" };
slide9.addText("07. ELITE CRAFTSMANSHIP", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: "FFFFFF" });

// Slide 10: Material Detail - Geneva Kit
let slide10 = pptx.addSlide();
slide10.background = { color: DARK_BG };
slide10.addText("08. THE GENEVA KIT", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: ACCENT_BLUE });
slide10.addText("Sustainable Luxury & High-Tech Utility", { x: 0.5, y: 1.0, w: 9, fontSize: 18, color: "FFFFFF" });
slide10.addText("• 100W GaN Fast Charger in Anodized Aluminum\n• Custom GTI 5G-AI White Paper (Hardcover)\n• Sustainable Eco-Canvas Tote Bag", { x: 0.5, y: 2.0, w: 8, fontSize: 20, color: "FFFFFF", lineSpacing: 35 });

// Slide 11: Global Implementation
let slide11 = pptx.addSlide();
slide11.background = { color: DARK_BG };
slide11.addText("09. IMPLEMENTATION TIMELINE", { x: 0.5, y: 0.5, w: 9, fontSize: 28, bold: true, color: ACCENT_BLUE });
slide11.addText("Phase 1: TOKYO (Innovation) | Phase 2: SAN JOSE (Intelligence)\nPhase 3: MUNICH (Integration) | Phase 4: GENEVA (Synthesis)", { x: 0.5, y: 2.0, w: 9, fontSize: 18, color: "FFFFFF", align: "center" });

// Slide 12: Vision & Conclusion
let slide12 = pptx.addSlide();
slide12.background = { color: DARK_BG };
slide12.addText("CONCLUSION: DEFINING THE INFINITE FUTURE", { x: 0.5, y: 3.5, w: 9, fontSize: 32, bold: true, color: "FFFFFF", align: "center" });
slide12.addText("Strategic Leadership | Unparalleled Visuals | Global Impact", { x: 0.5, y: 4.2, w: 9, fontSize: 18, color: TITANIUM_GRAY, align: "center" });

pptx.writeFile({ fileName: "GTI_Forum_2026_Final_Proposal_V7_Epic_Consistency.pptx" }).then(fileName => {
    console.log(`PPT created: ${fileName}`);
});
