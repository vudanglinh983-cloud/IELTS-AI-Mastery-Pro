import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

async function initData() {
  const cefrPath = path.join(process.cwd(), 'data/cefr.csv');
  const oxfordPath = path.join(process.cwd(), 'data/oxford3000.csv');
  const awlPath = path.join(process.cwd(), 'data/awl.csv');

  const cefrData = parse(fs.readFileSync(cefrPath, 'utf8'), { columns: true });
  const oxfordData = parse(fs.readFileSync(oxfordPath, 'utf8'), { columns: true });
  const awlData = parse(fs.readFileSync(awlPath, 'utf8'), { columns: true });

  const oxfordMap = new Map(oxfordData.map(item => [item.word.trim().toLowerCase(), item]));
  const awlSet = new Set(awlData.map(item => item.word.trim().toLowerCase()));

  const vocabulary = [];

  for (const item of cefrData) {
    const word = item.word.trim().toLowerCase();
    const oxfordInfo = oxfordMap.get(word) || { meaning: '', example: '' };
    const isAcademic = awlSet.has(word);
    
    let source = 'cefr';
    if (oxfordMap.has(word)) source += ',oxford';
    if (isAcademic) source += ',awl';

    let level = item.level;
    if (isAcademic) level = 'B2-C1';

    const collocations = [`${word} in society`, `${word} development`];
    
    let topic = 'general';
    if (['pollution', 'climate'].includes(word)) topic = 'environment';

    vocabulary.push({
      word,
      level,
      pos: item.pos || 'unknown',
      meaning: oxfordInfo.meaning || '',
      example: oxfordInfo.example || '',
      source,
      is_academic: isAcademic,
      frequency: 1,
      collocations,
      topic
    });
  }

  const outputPath = path.join(process.cwd(), 'data/vocabulary.json');
  if (!fs.existsSync(path.dirname(outputPath))) fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  
  fs.writeFileSync(outputPath, JSON.stringify(vocabulary, null, 2));
  console.log(`✅ Vocabulary JSON created at ${outputPath}`);
}

initData().catch(console.error);
