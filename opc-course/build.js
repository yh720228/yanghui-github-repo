const pptxgen = require('pptxgenjs');
const html2pptx = require('/Users/yanghui/.accio/accounts/7083156762/agents/DID-F456DA-2B0D4C/agent-core/skills/pptx/scripts/html2pptx.js');
const path = require('path');

const SLIDES_DIR = path.join(__dirname, 'slides');

async function build() {
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_16x9';
  pptx.author = '杨辉 · 乡村硅谷';
  pptx.title = '手搓政务幕僚——衢江区领导干部OPC通识与AI技能提升课程';
  pptx.subject = '政务OPC · AI政务幕僚 · Accio Work';

  const slideFiles = [
    'slide01_cover.html',
    'slide02_agenda.html',
    'slide03_module1_intro.html',
    'slide04_ai_era.html',
    'slide05_module2_intro.html',
    'slide06_opc_five_words.html',
    'slide07_opc_types.html',
    'slide08_opc_data.html',
    'slide09_module3_intro.html',
    'slide10_gov_opc_scenarios.html',
    'slide11_ai_mechanism.html',
    'slide12_module4_intro.html',
    'slide13_step1_login.html',
    'slide14_step2_soul.html',
    'slide15_step3_memory.html',
    'slide16_step4_skills.html',
    'slide17_step5_test.html',
    'slide18_module5_safety.html',
    'slide19_landing_path.html',
    'slide20_closing.html',
  ];

  for (const file of slideFiles) {
    const filePath = path.join(SLIDES_DIR, file);
    console.log(`Processing: ${file}`);
    try {
      await html2pptx(filePath, pptx);
      console.log(`  ✓ Done`);
    } catch (err) {
      console.error(`  ✗ Error: ${err.message}`);
      // Continue with next slide
    }
  }

  const outPath = path.join(__dirname, '衢江区领导干部OPC政务幕僚培训课件.pptx');
  await pptx.writeFile({ fileName: outPath });
  console.log(`\nPresentation saved to: ${outPath}`);
}

build().catch(console.error);
