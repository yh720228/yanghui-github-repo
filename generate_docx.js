const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat } = require('docx');

const doc = new Document({
    sections: [{
        properties: {},
        children: [
            new Paragraph({ text: "GTI Forum 2026: Full Bid Document (V4)", heading: HeadingLevel.HEADING_1, alignment: AlignmentType.CENTER }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "1. Strategic Insight", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("The GTI Forum 2026 arrives at a pivotal moment where AI and 6G are no longer separate trajectories but a single, fused reality.")] }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "2. Dual Themes", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("Sovereign Intelligence (Theme A): Emphasizing security and autonomy.")] }),
            new Paragraph({ children: [new TextRun("Collective Future (Theme B): Highlighting sustainability and progress.")] }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "3. Visual Identity System", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("Primary Palette: Obsidian Black and Prism Blue. Design Language: Futurist Minimalism.")] }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "4. Cinematic Stage Design", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("270-degree curved LED screen, boutique lounge setup, dynamic lighting.")] }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "5. Material Craftsmanship", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("Elite Badge: Brushed Titanium, 85mm x 54mm x 1mm, Laser-etched logo.")] }),
            new Paragraph({ text: "" }),
            new Paragraph({ text: "6. Global Implementation", heading: HeadingLevel.HEADING_2 }),
            new Paragraph({ children: [new TextRun("Tokyo, San Jose, Munich, and Geneva.")] }),
        ],
    }],
});

Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync("GTI_Forum_2026_Full_Bid_Document_V4.docx", buffer);
    console.log("DOCX created: GTI_Forum_2026_Full_Bid_Document_V4.docx");
});
