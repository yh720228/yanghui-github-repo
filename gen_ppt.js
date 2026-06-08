const pptxgen = require("pptxgenjs");

let pptx = new pptxgen();

// Define GTI Blue and other colors
const GTI_BLUE = "002060";
const WHITE = "FFFFFF";
const CYAN = "00FFFF";

// Common slide background
const commonBg = { color: GTI_BLUE };

// 1. Slide 1: Cover
let slide1 = pptx.addSlide();
slide1.background = commonBg;

slide1.addText("GTI INTERNATIONAL FORUM 2026", {
    x: 0.5, y: 2.0, w: "90%", h: 1.0,
    fontSize: 44, bold: true, color: WHITE, align: "left"
});
slide1.addText("PROPOSAL PRESENTATION", {
    x: 0.5, y: 3.0, w: "90%", h: 0.8,
    fontSize: 32, color: CYAN, align: "left"
});
slide1.addText("Venue: Barcelona, Spain | Date: February 2026", {
    x: 0.5, y: 5.0, w: "90%", h: 0.5,
    fontSize: 18, color: WHITE, align: "left"
});

// 2. Slide 2: Project Background & Understanding
let slide2 = pptx.addSlide();
slide2.background = commonBg;

slide2.addText("Project Background & Understanding", {
    x: 0.5, y: 0.5, w: "90%", h: 0.8,
    fontSize: 32, bold: true, color: WHITE
});

const backgroundPoints = [
    { title: "BOUTIQUE", desc: "Tailored and exclusive experiences designed for global tech visionaries and industry decision-makers." },
    { title: "ELITE", desc: "A high-level assembly of the brightest minds, fostering impactful dialogues in the telecommunications sector." },
    { title: "GLOBAL", desc: "Strategic cross-border ecosystem collaboration aimed at driving sustainable and ubiquitous intelligence." }
];

backgroundPoints.forEach((pt, idx) => {
    slide2.addText(pt.title, {
        x: 0.8, y: 1.8 + (idx * 1.5), w: 3, h: 0.4,
        fontSize: 24, bold: true, color: CYAN
    });
    slide2.addText(pt.desc, {
        x: 0.8, y: 2.2 + (idx * 1.5), w: 8, h: 0.6,
        fontSize: 18, color: WHITE
    });
});

// 3. Slide 3: Theme A
let slide3 = pptx.addSlide();
slide3.background = commonBg;

slide3.addText("Theme A: Integrated Intelligence, Open Source for Good", {
    x: 0.5, y: 0.5, w: "90%", h: 0.8,
    fontSize: 28, bold: true, color: WHITE
});

slide3.addText("Design Concept:\nA digital-first aesthetic merging neural network motifs with open-source node clusters. It symbolizes the organic growth of collaborative intelligence.", {
    x: 0.5, y: 1.8, w: 4, h: 3,
    fontSize: 18, color: WHITE
});

slide3.addText("[Theme A KV Image Here]\n\nVisual Features:\n- Deep blue background\n- Glowing cyan data streams\n- Abstract GTI logo silhouette\n- High-tech holographic textures", {
    x: 5.0, y: 1.8, w: 4.5, h: 3,
    fontSize: 16, color: CYAN, border: { type: 'dash', color: CYAN, pt: 1 }
});

// 4. Slide 4: Theme B
let slide4 = pptx.addSlide();
slide4.background = commonBg;

slide4.addText("Theme B: Building a Ubiquitous, Trusted & Open AI Ecosystem", {
    x: 0.5, y: 0.5, w: "90%", h: 0.8,
    fontSize: 28, bold: true, color: WHITE
});

slide4.addText("Design Concept:\nA structural and transparent mesh of cubes representing 'Trust' and 'Openness'. It conveys a solid foundation for the global AI ecosystem.", {
    x: 0.5, y: 1.8, w: 4, h: 3,
    fontSize: 18, color: WHITE
});

slide4.addText("[Theme B KV Image Here]\n\nVisual Features:\n- Minimalist architectural style\n- Crystalline textures\n- Soft-focus digital icons\n- Elegant layering of light and shadow", {
    x: 5.0, y: 1.8, w: 4.5, h: 3,
    fontSize: 16, color: CYAN, border: { type: 'dash', color: CYAN, pt: 1 }
});

// 5. Slide 5: Visual Identity Extension
let slide5 = pptx.addSlide();
slide5.background = commonBg;

slide5.addText("Visual Identity Extension", {
    x: 0.5, y: 0.5, w: "90%", h: 0.8,
    fontSize: 32, bold: true, color: WHITE
});

const viItems = [
    { title: "Smart Badges", desc: "NFC-enabled sleek black cards with metallic blue laser-etched GTI branding." },
    { title: "Premium Folders", desc: "Eco-friendly matte-finish folders with embossed silver logo and tech-texture inner lining." },
    { title: "Curated Gifts", desc: "Bespoke tech organizers featuring custom AI-inspired geometric patterns." }
];

viItems.forEach((item, idx) => {
    slide5.addText(`• ${item.title}: ${item.desc}`, {
        x: 0.8, y: 1.8 + (idx * 1.2), w: 8.5, h: 1.0,
        fontSize: 20, color: WHITE, bullet: true
    });
});

// 6. Slide 6: Immersive Stage & Spatial Design
let slide6 = pptx.addSlide();
slide6.background = commonBg;

slide6.addText("Immersive Stage & Spatial Design", {
    x: 0.5, y: 0.5, w: "90%", h: 0.8,
    fontSize: 32, bold: true, color: WHITE
});

slide6.addText("• 270-Degree Curve LED: A massive panoramic display that wraps around the audience, creating a fully immersive visual environment.", {
    x: 0.8, y: 1.8, w: 8.5, h: 1.2,
    fontSize: 20, color: WHITE, bullet: true
});

slide6.addText("• Lounge-Style Seating: Switching from traditional rows to ergonomic, premium lounge hubs to encourage networking.", {
    x: 0.8, y: 3.2, w: 8.5, h: 1.2,
    fontSize: 20, color: WHITE, bullet: true
});

// 7. Slide 7: Closing
let slide7 = pptx.addSlide();
slide7.background = commonBg;

slide7.addText("Thank You for Your Attention", {
    x: 0.5, y: 2.5, w: "90%", h: 1.0,
    fontSize: 44, bold: true, color: WHITE, align: "center"
});

slide7.addText("Contact: secretariat@gti-forum.org\nwww.gti-forum.org", {
    x: 0.5, y: 4.5, w: "90%", h: 0.8,
    fontSize: 22, color: CYAN, align: "center"
});

// Export
pptx.writeFile({ fileName: "GTI_Forum_2026_Proposal_Presentation_DEMO.pptx" })
    .then(fileName => {
        console.log(`PPT created: ${fileName}`);
    })
    .catch(err => {
        console.error(err);
    });
