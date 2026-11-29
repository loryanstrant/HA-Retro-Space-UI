import {readFile,writeFile,copyFile,mkdir} from 'node:fs/promises';
const target='custom_components/retro_space_ui/frontend';
await mkdir(target,{recursive:true});
let model=await readFile('frontend/model.js','utf8');
let card=await readFile('frontend/card.js','utf8');
const layout=await readFile('frontend/layout.js','utf8');
let editor='';
try {editor=await readFile('frontend/editor.js','utf8');}catch { /* Native editor pending design review. */ }
const strip=source=>source.replace(/^import .*?;\n/gm,'').replace(/^export /gm,'');
const css=await readFile('frontend/styles.css','utf8');
await writeFile(`${target}/retro-space-ui.js`,(`// Built by npm run build. Edit frontend/ sources instead.\nconst CARD_CSS=${JSON.stringify(css)};\n${strip(model)}\n${strip(card)}\n${strip(layout)}\n${strip(editor)}`).trimEnd()+'\n');
await copyFile('frontend/themes.json',`${target}/themes.json`);
await writeFile(`${target}/fonts.css`,[ ['Retro Space Display','BebasNeue.ttf',400],['Retro Space Barlow','Barlow.ttf',400],['Retro Space Barlow','Barlow-SemiBold.ttf',600] ].map(([name,file,weight])=>`@font-face{font-family:'${name}';src:url('/retro_space_ui/fonts/${file}') format('truetype');font-weight:${weight};font-style:normal;font-display:swap}`).join('\n')+'\n');
console.log('Built local card bundle, themes and font stylesheet.');
