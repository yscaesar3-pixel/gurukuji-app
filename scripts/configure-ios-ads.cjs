const fs=require('node:fs');
const mode=process.env.GURUKUJI_IOS_AD_MODE || 'test';
if(!['test','off','banner','full'].includes(mode))throw Error('Unknown iOS ad mode');
if(['banner','full'].includes(mode)&&process.env.GURUKUJI_PRODUCTION_ADS_APPROVED!=='YES')throw Error('Production ads not approved');
const file='www/index.html', source=fs.readFileSync(file,'utf8');
const marker=/const IOS_AD_MODE = '(test|off|banner|full)';/g;
if([...source.matchAll(marker)].length!==1)throw Error('Ad mode marker missing or duplicated');
fs.writeFileSync(file,source.replace(marker,`const IOS_AD_MODE = '${mode}';`));
console.log(`iOS ad mode: ${mode}. ${mode==='test'?'TESTFLIGHT ONLY — DO NOT SUBMIT TO APP STORE':''}`);
