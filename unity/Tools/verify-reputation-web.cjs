const fs=require('node:fs'),path=require('node:path'),http=require('node:http'),assert=require('node:assert/strict');
const {createRequire}=require('node:module');
const source=process.env.AW_WEB_SOURCE||path.resolve(__dirname,'../../../anotherworld-website');
const {chromium}=createRequire(path.join(source,'package.json'))('playwright');
const root=path.resolve(__dirname,'../Builds/Web'),logs=path.resolve(__dirname,'../Logs');
(async()=>{
 const server=http.createServer((req,res)=>{
  const pathname=new URL(req.url,'http://localhost').pathname;
  const file=path.resolve(root,'.'+decodeURIComponent(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
  fs.stat(file,(error,stat)=>{
   if(error||!stat.isFile()){res.writeHead(404).end();return;}
   const type=file.includes('.framework.js')||file.endsWith('.js')?'application/javascript':file.includes('.wasm')?'application/wasm':file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':'application/octet-stream';
   const headers={'Content-Type':type,'Content-Length':stat.size};if(file.endsWith('.unityweb'))headers['Content-Encoding']='gzip';
   res.writeHead(200,headers);fs.createReadStream(file).pipe(res);
  });
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));let browser;
 try{
  browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
  const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[],reports=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{const match=m.text().match(/ANTHOS_REPUTATION:(\{[^\n]+\})/);if(match)reports.push(JSON.parse(match[1]));if(m.type()==='error'&&!m.text().includes('favicon'))errors.push(m.text());});
  await page.goto(`http://127.0.0.1:${server.address().port}/`,{waitUntil:'domcontentloaded',timeout:120000});
  await page.waitForFunction(()=>window.unityInstance||document.querySelector('#error')?.textContent,null,{timeout:600000});
  assert.equal(await page.evaluate(()=>document.querySelector('#error')?.textContent||''),'');
  await page.evaluate(()=>unityInstance.SendMessage('GameSettings','SetQuality','Low'));
  await page.locator('canvas').click();
  await page.evaluate(()=>unityInstance.SendMessage('City services','ReportReputation'));
  for(let i=0;i<60&&!reports.length;i++)await page.waitForTimeout(500);
  assert(reports.length,'No reputation diagnostics from Unity');
  assert.deepEqual(reports[0],{score:0,title:'Neutral',citizens:'Neutral',yabatan:'Neutral',churchPresent:true,churchVisible:true,believersVisible:true});
  await page.evaluate(()=>unityInstance.SendMessage('City services','TravelTo','Yabatan Church'));
  await page.waitForTimeout(4000);
  const before=reports.length;await page.evaluate(()=>unityInstance.SendMessage('City services','ReportReputation'));
  for(let i=0;i<60&&reports.length===before;i++)await page.waitForTimeout(500);
  assert(reports.length>before,'No outside-dome diagnostics');
  assert(reports.at(-1).churchVisible&&reports.at(-1).believersVisible,'City cloak hid the exterior compound');
  fs.mkdirSync(logs,{recursive:true});await page.screenshot({path:path.join(logs,'web-yabatan-arrival.png')});
  await page.keyboard.down('w');await page.waitForTimeout(5000);await page.keyboard.up('w');
  await page.screenshot({path:path.join(logs,'web-yabatan-courtyard.png')});
  fs.writeFileSync(path.join(logs,'web-reputation-check.json'),JSON.stringify({passed:errors.length===0,reputation:reports[0],outsideDome:reports.at(-1),errors,note:'Software rendering; not a mobile performance guarantee'},null,2));
  assert.deepEqual(errors,[]);console.log('PASS: real Unity Web player, neutral reputation HUD, Yabatan destination and instanced scene rendering');
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
