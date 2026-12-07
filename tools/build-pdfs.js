// data/ ফোল্ডারের তথ্য থেকে সব চেকলিস্ট ও ফর্মের PDF তৈরি করে। GitHub Actions এটা নিজে চালায়।
const fs=require('fs'),path=require('path'),http=require('http'),vm=require('vm'),{chromium}=require('playwright');
const root=path.join(__dirname,'..'),ctx={window:{}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'/data/site-data.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(root+'/data/visa-data.js','utf8')+';this.V=visaDatabase',ctx);
const mime={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.css':'text/css'};
const srv=http.createServer((req,res)=>{const f=path.join(root,decodeURIComponent(req.url.split('?')[0]));fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream'});res.end(b)})});
(async()=>{await new Promise(r=>srv.listen(8123,r));const br=await chromium.launch(),pg=await br.newPage();
const jobs=[...ctx.V.map(c=>[`?c=${c.id}`,`pdfs/${c.id}.pdf`]),...ctx.window.SITE.forms.map(f=>[`?f=${f.id}`,`pdfs/forms/${f.id}.pdf`])];
fs.mkdirSync(root+'/pdfs/forms',{recursive:true});
for(const [qs,out] of jobs){await pg.goto('http://localhost:8123/checklist.html'+qs,{waitUntil:'networkidle'});await pg.waitForSelector('body[data-ready]');
await pg.pdf({path:path.join(root,out),width:'210mm',height:'297mm',printBackground:true,margin:{top:0,right:0,bottom:0,left:0}});console.log('ok',out)}
await br.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
