import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';

await mkdir('artifacts',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
const errors=[],models=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
page.on('response',r=>{if(r.url().includes('/assets/models/'))models.push({url:r.url(),status:r.status()})});
try{
 const response=await page.goto('http://127.0.0.1:4173',{waitUntil:'domcontentloaded',timeout:60000});
 if(!response?.ok())throw new Error('Sayfa HTTP yanıtı başarısız');
 await page.locator('#play').click();
 await page.locator('#scene canvas').waitFor({state:'visible',timeout:30000});
 await delay(9000);
 const ui=await page.evaluate(()=>({
  canvas:!!document.querySelector('#scene canvas'),
  canvasWidth:document.querySelector('#scene canvas')?.width||0,
  canvasHeight:document.querySelector('#scene canvas')?.height||0,
  hud:getComputedStyle(document.querySelector('#hud')).display,
  menu:getComputedStyle(document.querySelector('#menu')).display,
  mobileMedia:matchMedia('(max-width: 600px)').matches,
  viewportWidth:innerWidth
 }));
 await page.screenshot({path:'artifacts/mobile-game.png',fullPage:true});
 if(!ui.canvas||!ui.canvasWidth||!ui.canvasHeight)throw new Error('WebGL canvas oluşturulamadı');const collision=await page.evaluate(()=>({count:window.__MRK_DEBUG?.buildingCount??0,blocked:window.__MRK_DEBUG?.isBlocked(8.5,8.5,.5)??false,animation:window.__MRK_DEBUG?.fallbackAnimationReady??false}));if(collision.count<1||!collision.blocked||!collision.animation)throw new Error('Bina çarpışması veya karakter animasyon hazırlığı başarısız: '+JSON.stringify(collision));const spawnClear=await page.evaluate(()=>!window.__MRK_DEBUG?.isBlocked(4,0,1.35));if(!spawnClear)throw new Error('Araç başlangıç noktası bina çarpışmasına takılıyor');const cameraMovement=await page.evaluate(()=>({front:window.__MRK_DEBUG?.cameraRelativeInput(0,-1,0),rotated:window.__MRK_DEBUG?.cameraRelativeInput(0,-1,Math.PI/2)}));if(Math.abs(cameraMovement.front.z+1)>.001||Math.abs(cameraMovement.rotated.x+1)>.001||Math.abs(cameraMovement.rotated.z)>.001)throw new Error('Karakter hareketi kamera yönüne göre dönmüyor: '+JSON.stringify(cameraMovement));
 if(ui.hud==='none'||ui.menu!=='none')throw new Error('Oyun arayüzü doğru açılmadı');
 if(!ui.mobileMedia||ui.viewportWidth!==390)throw new Error('Mobil CSS görünümü uygulanmadı');
 if(errors.length)throw new Error('Tarayıcı hataları: '+errors.join(' | '));
 if(models.some(x=>x.status!==200))throw new Error('Model indirme hatası: '+JSON.stringify(models));
 if(models.length<4)throw new Error('Dört modelin hepsi yüklenmedi: '+JSON.stringify(models));
 const canvasBox=await page.locator('#scene canvas').boundingBox();if(!canvasBox)throw new Error('Kamera alanı bulunamadı');const yawBefore=await page.evaluate(()=>window.__MRK_DEBUG?.cameraYaw??0);await page.mouse.move(canvasBox.x+canvasBox.width/2,canvasBox.y+canvasBox.height/2);await page.mouse.down();await page.mouse.move(canvasBox.x+canvasBox.width/2+70,canvasBox.y+canvasBox.height/2+25,{steps:5});await page.mouse.up();const yawAfter=await page.evaluate(()=>window.__MRK_DEBUG?.cameraYaw??0);if(Math.abs(yawAfter-yawBefore)<.05)throw new Error('Kamera sürükleme ile dönmüyor');await page.setViewportSize({width:844,height:390});await delay(250);const landscape=await page.evaluate(()=>({aspect:window.__MRK_DEBUG?.cameraAspect??0,wide:innerWidth>innerHeight,canvasWidth:document.querySelector('#scene canvas')?.width??0}));if(!landscape.wide||landscape.aspect<1.5||landscape.canvasWidth<800)throw new Error('Yatay ekran boyutu uygulanmadı: '+JSON.stringify(landscape));await page.setViewportSize({width:390,height:844});await delay(250);const portrait=await page.evaluate(()=>({aspect:window.__MRK_DEBUG?.cameraAspect??0,wide:innerWidth>innerHeight}));if(portrait.wide||portrait.aspect>.7)throw new Error('Dikey ekran boyutu uygulanmadı: '+JSON.stringify(portrait));await page.locator('#mapBtn').click();
 if(!(await page.locator('#mapPanel').evaluate(e=>e.classList.contains('open'))))throw new Error('Harita açılmadı');
 await page.locator('#mapClose').click();
 const world=await page.evaluate(()=>({npcCount:window.__MRK_DEBUG?.npcCount??-1,cityDecorationCount:window.__MRK_DEBUG?.cityDecorationCount??-1,npcDensity:window.__MRK_DEBUG?.npcDensity??-1,cityDensity:window.__MRK_DEBUG?.cityDensity??-1,trafficCount:window.__MRK_DEBUG?.trafficCount??-1,characterModel:window.__MRK_DEBUG?.characterModel??false}));
 if(world.npcCount<1||world.npcCount>20||world.cityDecorationCount<1||world.trafficCount<1||!world.characterModel)throw new Error('Şehir kalabalığı veya karakter oluşturulmadı: '+JSON.stringify(world));
 await page.locator('#hudSettings').click();
 if(!(await page.locator('#npcDensity').count()))throw new Error('Yaya yoğunluk ayarı görünmüyor');
 if(!(await page.locator('#trafficDensity').count()))throw new Error('Trafik yoğunluk ayarı görünmüyor');
 await page.locator('#npcDensity').evaluate(el=>{el.value='20';el.dispatchEvent(new Event('input',{bubbles:true}))});
 const reduced=await page.evaluate(()=>window.__MRK_DEBUG?.npcCount??-1);
 if(reduced<1||reduced>=world.npcCount)throw new Error('Yaya yoğunluk ayarı çalışmıyor');
 await page.locator('#trafficDensity').evaluate(el=>{el.value='10';el.dispatchEvent(new Event('input',{bubbles:true}))});
 const reducedTraffic=await page.evaluate(()=>window.__MRK_DEBUG?.trafficCount??-1);
 if(reducedTraffic<1||reducedTraffic>=world.trafficCount)throw new Error('Trafik yoğunluk ayarı çalışmıyor');
 await page.locator('#close').click();
 await page.locator('#profileBtn').click();
 if(!(await page.locator('#panel').evaluate(e=>e.classList.contains('open'))))throw new Error('Karakter paneli açılmadı');
 await page.locator('#close').click();
 await page.locator('#carBtn').click();
 await page.waitForFunction(()=>document.querySelector('#toast')?.textContent.includes('Araca bindin'));
 await page.locator('#carBtn').click();
 await page.waitForFunction(()=>document.querySelector('#toast')?.textContent.includes('Araçtan indin'));
 if(errors.length)throw new Error('Etkileşimlerden sonra tarayıcı hatası: '+errors.join(' | '));
 console.log(JSON.stringify({result:'PASS',ui,models,consoleErrors:errors,interactions:['start','pedestrian/traffic/city density','character panel','map open/close','enter vehicle','exit vehicle']},null,2));
}catch(e){
 await page.screenshot({path:'artifacts/mobile-game-failure.png',fullPage:true}).catch(()=>{});
 console.error(JSON.stringify({result:'FAIL',error:e.message,models,consoleErrors:errors},null,2));
 process.exitCode=1;
}finally{await browser.close();}
