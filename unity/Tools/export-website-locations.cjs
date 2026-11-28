// Capture the real browser map's locations for the Unity migration, without editing or publishing the website.
const fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module'),{execFileSync}=require('node:child_process');
const source=path.resolve(process.argv[2]||path.join(__dirname,'../../../anotherworld-website'));
const requireSource=createRequire(path.join(source,'package.json'));
const {chromium}=requireSource('playwright'),esbuild=requireSource('esbuild');
(async()=>{
 const entry=path.join(source,'main.js');
 const result=await esbuild.build({absWorkingDir:source,entryPoints:[entry],bundle:true,format:'esm',write:false,outdir:'dist',platform:'browser',loader:{'.wasm':'file'},external:['node:fs/promises','node:url'],plugins:[{name:'capture-map',setup(build){build.onLoad({filter:/[\\/]main\.js$/},()=>({contents:fs.readFileSync(entry,'utf8').replace('worldMap=createWorldMap({','worldMap=createWorldMap(window.__unityMapSource={'),loader:'js'}));}}]});
 const bundle=result.outputFiles.find(f=>f.path.endsWith('.js')).text;
 const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({serviceWorkers:'block'}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/dist/bundle.js',r=>r.fulfill({contentType:'application/javascript',body:bundle}));
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0;});
  await page.goto(process.env.SOURCE_URL||'http://localhost:8080/?debug',{waitUntil:'domcontentloaded',timeout:180000});
  await page.waitForFunction(()=>window.__unityMapSource&&window.__aw?.diagnostics,null,{timeout:180000});
  const rows=await page.evaluate(()=>[...window.__unityMapSource.destinations(),...window.__aw.diagnostics.civicBuildings].map(p=>({name:p.name||p.label,x:p.x??p.pos?.x,z:p.z??p.pos?.z,kind:p.kind||p.type||'destination'})).filter(p=>p.name&&Number.isFinite(p.x)&&Number.isFinite(p.z)));
  const churchModule=await import(require('node:url').pathToFileURL(path.join(source,'yabatan-church.js')).href);
  rows.push({name:'Yabatan Church',x:churchModule.CHURCH.x,z:churchModule.CHURCH.z,kind:'church'});
  if(errors.length)throw Error(errors.join('\n'));
  const seen=new Set(),locations=rows.filter(p=>{const key=p.name+'|'+p.x+'|'+p.z;if(seen.has(key))return false;seen.add(key);return true;}).map(p=>({...p,status:'Pending Unity review'}));
  const revision=execFileSync('git',['rev-parse','HEAD'],{cwd:source,encoding:'utf8'}).trim();
  const out=path.resolve(__dirname,'../Assets/Resources/World/website-locations.json');
  fs.writeFileSync(out,JSON.stringify({source:'anotherworld.world / Xenos-Crypt/alpha',revision,locations},null,2)+'\n');
  console.log(JSON.stringify({locations:locations.length,revision,output:out}));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
