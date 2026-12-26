const fs=require('node:fs');const path=require('node:path');
const root=path.resolve(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
let html=read('index.html').replace('<link rel="stylesheet" href="src/style.css">','<style>\n'+read('src/style.css')+'\n</style>').replace(/<script defer src="src\/core.js"><\/script><script defer src="src\/app.js"><\/script>/,'');
const inline=s=>s.replace(/<\/script/gi,'<\\/script');
html=html.replace('</body>',()=>'<script>\n'+inline(read('src/core.js'))+'\n</script>\n<script>\n'+inline(read('src/app.js'))+'\n</script>\n</body>');
fs.mkdirSync(path.join(root,'dist'),{recursive:true});fs.writeFileSync(path.join(root,'dist','OpenGenealogy.html'),html);
console.log('Built dist/OpenGenealogy.html');
