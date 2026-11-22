const {chromium} = require('playwright');
const fs = require('fs');
const path = require('path');
const {pathToFileURL} = require('url');
async function snapshot(page) {
  await page.evaluate(() => window.scrollTo({top:0,left:0,behavior:'instant'}));
  return page.evaluate(() => [...document.body.querySelectorAll('*')]
    .filter(el => !['SCRIPT','STYLE'].includes(el.tagName))
    .map(el => {
      const s = getComputedStyle(el), r = el.getBoundingClientRect();
      const props = ['display','position','color','backgroundColor','fontFamily','fontSize','fontWeight','lineHeight','margin','padding','border','borderRadius','boxShadow','width','height','maxWidth','gap','alignItems','alignSelf','justifyContent','flex','gridTemplateColumns','visibility','opacity'];
      return {tag:el.tagName,id:el.id, rect:[r.x,r.y,r.width,r.height],style:props.map(p=>s[p]),value:el.value,checked:el.checked,
        text: [...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('')};
    }));
}
(async () => {
 process.chdir(__dirname);
 const baseline = fs.mkdtempSync(path.join(require('os').tmpdir(),'algebra-baseline-'));
 require('child_process').execFileSync('python',['-c','import sys,zipfile; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])','backup/original-html.zip',baseline]);
 const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const files=['index.html',...fs.readdirSync('lessons').filter(f=>f.endsWith('.html')).map(f=>'lessons/'+f)];
 let failures=0;
 for (const file of files) {
   for (const mode of ['desktop','mobile','print']) {
     const context=await browser.newContext({viewport:{width:mode==='mobile'?390:1280,height:900}, reducedMotion:'reduce'});
     // Lesson 8 focuses an input on load. Keep both comparison pages at the
     // same scroll position rather than sampling a native smooth scroll.
     await context.addInitScript(() => { const focus=HTMLElement.prototype.focus; HTMLElement.prototype.focus=function(){return focus.call(this,{preventScroll:true});}; });
     const pages=await Promise.all([context.newPage(),context.newPage()]);
     const errors=[];
     for (const p of pages) {p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>errors.push(r.url()));if(mode==='print')await p.emulateMedia({media:'print'});}
     await pages[0].goto(pathToFileURL(path.join(baseline,file)).href);
     await pages[1].goto(pathToFileURL(path.resolve(file)).href);
     for(const page of pages) await page.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}'});
     // Match the intentional course availability text update for visual comparison.
     if(file==='index.html') await pages[0].evaluate(()=>{for(const el of document.querySelectorAll('strong'))if(el.textContent==='1–5 и 12')el.textContent='1–8 и 11–14';});
     const a=await snapshot(pages[0]),b=await snapshot(pages[1]);
     const diffs=a.map((v,i)=>JSON.stringify(v)===JSON.stringify(b[i])?null:{index:i,before:v,after:b[i]}).filter(Boolean);
     if(diffs.length||a.length!==b.length||errors.length){failures++;console.log(JSON.stringify({file,mode,differences:diffs.slice(0,3),lengths:[a.length,b.length],errors}));}
     if(mode==='desktop'&&file!=='index.html') {
       for(const page of pages) await page.evaluate(()=>{
         window.print=()=>{document.body.dataset.printTest='passed';};
         for(const input of document.querySelectorAll('input')){if(input.type==='range')input.value=String((Number(input.min||0)+Number(input.max||100))/2);else if(input.type==='radio'||input.type==='checkbox')input.checked=true;else input.value='2';input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));}
         for(const button of document.querySelectorAll('button'))button.click();
       });
       const a2=await snapshot(pages[0]),b2=await snapshot(pages[1]);
       if(JSON.stringify(a2)!==JSON.stringify(b2)||errors.length){failures++;console.log(JSON.stringify({file,interaction:'failed',errors}));}
     }
     await context.close();
   }
   console.log('Checked '+file);
 }
 await browser.close();
 console.log('Failures: '+failures);process.exitCode=failures?1:0;
})().catch(e=>{console.error(e);process.exitCode=1;});
