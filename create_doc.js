const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, LevelFormat, Table, TableRow, TableCell, BorderStyle, WidthType, ShadingType, VerticalAlign } = require('docx');

const mdPath = '/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/project/衢州乡村硅谷OPC社区建设发展白皮书_初稿.md';
const docxPath = '/Users/yanghui/Desktop/衢州乡村硅谷OPC社区建设发展白皮书_初稿.docx';

const content = fs.readFileSync(mdPath, 'utf8');
const lines = content.split('\n');

const children = [];
const numberingConfig = [
  {
    reference: "bullet-list",
    levels: [{
      level: 0,
      format: LevelFormat.BULLET,
      text: "•",
      alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } }
    }]
  },
  {
    reference: "numbered-list",
    levels: [{
      level: 0,
      format: LevelFormat.DECIMAL,
      text: "%1.",
      alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 720, hanging: 360 } } }
    }]
  }
];

let inTable = false;
let tableRows = [];

function parseLine(line) {
  const trimmed = line.trim();
  
  // Table detection
  if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
    if (trimmed.includes('---|')) return; // Skip separator row
    inTable = true;
    const cells = trimmed.split('|').filter(c => c !== '').map(c => c.trim());
    tableRows.push(cells);
    return;
  } else if (inTable) {
    // End of table
    renderTable();
    inTable = false;
    tableRows = [];
  }

  if (trimmed === '') return;

  // Headings
  if (trimmed.startsWith('# ')) {
    children.push(new Paragraph({
      text: trimmed.replace('# ', ''),
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 400, after: 200 }
    }));
  } else if (trimmed.startsWith('## ')) {
    children.push(new Paragraph({
      text: trimmed.replace('## ', ''),
      heading: HeadingLevel.HEADING_2,
      spacing: { before: 300, after: 150 }
    }));
  } else if (trimmed.startsWith('### ')) {
    children.push(new Paragraph({
      text: trimmed.replace('### ', ''),
      heading: HeadingLevel.HEADING_3,
      spacing: { before: 200, after: 100 }
    }));
  } 
  // Lists
  else if (trimmed.startsWith('- ')) {
    children.push(new Paragraph({
      numbering: { reference: "bullet-list", level: 0 },
      children: [new TextRun(trimmed.replace('- ', ''))]
    }));
  } else if (/^\d+\.\s/.test(trimmed)) {
    children.push(new Paragraph({
      numbering: { reference: "numbered-list", level: 0 },
      children: [new TextRun(trimmed.replace(/^\d+\.\s/, ''))]
    }));
  }
  // Blockquotes
  else if (trimmed.startsWith('> ')) {
    children.push(new Paragraph({
      spacing: { before: 100, after: 100 },
      indent: { left: 720 },
      children: [new TextRun({ text: trimmed.replace('> ', ''), italics: true, color: "666666" })]
    }));
  }
  // Horizontal rule
  else if (trimmed === '---') {
    // No direct HR in docx-js simple way, skip or add border
  }
  // Bold/Italic formatting (simple regex)
  else {
    let text = trimmed;
    const parts = [];
    let lastIndex = 0;
    const regex = /(\*\*|__)(.*?)\1|(\*|_)(.*?)\3/g;
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(new TextRun(text.substring(lastIndex, match.index)));
      }
      if (match[1]) { // Bold
        parts.push(new TextRun({ text: match[2], bold: true }));
      } else if (match[3]) { // Italic
        parts.push(new TextRun({ text: match[4], italics: true }));
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < text.length) {
      parts.push(new TextRun(text.substring(lastIndex)));
    }
    
    children.push(new Paragraph({
      children: parts.length > 0 ? parts : [new TextRun(text)],
      spacing: { after: 120 }
    }));
  }
}

function renderTable() {
  if (tableRows.length === 0) return;
  
  const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
  const rows = tableRows.map((cells, rowIndex) => {
    return new TableRow({
      children: cells.map(cellText => new TableCell({
        borders: { top: border, bottom: border, left: border, right: border },
        shading: rowIndex === 0 ? { fill: "F2F2F2", type: ShadingType.CLEAR } : undefined,
        children: [new Paragraph({ children: [new TextRun({ text: cellText, bold: rowIndex === 0 })] })],
        verticalAlign: VerticalAlign.CENTER
      }))
    });
  });

  children.push(new Table({
    rows: rows,
    width: { size: 100, type: WidthType.PERCENTAGE }
  }));
}

for (const line of lines) {
  parseLine(line);
}
if (inTable) renderTable();

const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Arial", size: 22 }
      }
    }
  },
  numbering: { config: numberingConfig },
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: children
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(docxPath, buffer);
  console.log('DOCX created successfully at ' + docxPath);
});
