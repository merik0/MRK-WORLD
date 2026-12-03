import { chromium } from 'playwright';
import { setTimeout as delay } from 'node:timers/promises';

const browser = await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
const page = await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
const errors=[];
const modelResponses=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
page.on('response',r=>{if(r.url().includes('/assets/models/'))modelResponses.push({url:r.url(),status:r.status()})});
try {
  const response=await page.goto('http://127.0.0.1:4173',{waitUntil:'networkidle',timeout:60000});
  if(!response?.ok()) throw new Error('Sayfa HTTP yanıtı başarısız');
  await page.locator('#play').click();
  await page.locator('#scene canvas').waitFor({state:'visible',timeout:30000});
  await delay(10000);
  const ui=await page.evaluate(()=>({
    canvas:!!document.querySelector('#scene canvas'),
    canvasWidth:document.querySelector('#scene canvas')?.width||0,
    canvasHeight:document.querySelector('#scene canvas')?.height||0,
    hud:getComputedStyle(document.querySelector('#hud')).display,
    menu:getComputedStyle(document.querySelector('#menu')).display
  }));
  if(!ui.canvas||ui.canvasWidth===0||ui.canvasHeight===0) throw new Error('WebGL canvas oluşturulamadı');
  if(ui.hud==='none'||ui.menu!=='none') throw new Error('Oyun arayüzü beklenen duruma geçmedi');
  if(errors.length) throw new Error('Tarayıcı hataları: '+errors.join(' | '));
  if(modelResponses.some(x=>x.status!==200)) throw new Error('3D model isteği başarısız: '+JSON.stringify(modelResponses));
  if(modelResponses.length<4) throw new Error('Dört model isteğinin tamamı görülmedi: '+JSON.stringify(modelResponses));
  console.log(JSON.stringify({result:'PASS',ui,models:modelResponses,consoleErrors:errors},null,2));
} catch(e) {
  console.error(JSON.stringify({result:'FAIL',error:e.message,models:modelResponses,consoleErrors:errors},null,2));
  process.exitCode=1;
} finally { await browser.close(); }
