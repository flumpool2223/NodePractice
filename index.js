const franc = require('franc');
const langs = require('langs');
const colors = require('colors');
const input = process.argv[2];

if (!input) {
  console.log('❌ テキストを入力してください'.red);
  process.exit(1);
}

const langCode = franc(input);

if (langCode === 'und') {
  console.log('⚠️ 言語を特定できませんでした'.yellow);
} else {
  const language = langs.where('3', langCode);
  console.log(`🌐 言語: ${language.name.green}`);
}
