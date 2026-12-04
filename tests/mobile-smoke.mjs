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
 await page.locator('#garage').click();
 if(!(await page.locator('#panel').evaluate(e=>e.classList.contains('open'))))throw new Error('Garaj paneli açılmadı');
 await page.locator('#buyEngine').click();
 const garageUpgrade=await page.evaluate(()=>({engine:localStorage.getItem('mrkEngineLevel'),money:localStorage.getItem('mrkMoney')}));
 if(garageUpgrade.engine!=='1'||garageUpgrade.money!=='650')throw new Error('Garaj motor yükseltmesi veya para düşümü başarısız: '+JSON.stringify(garageUpgrade));
 await page.locator('#buyHandling').click();
 const handlingUpgrade=await page.evaluate(()=>({handling:localStorage.getItem('mrkHandlingLevel'),money:localStorage.getItem('mrkMoney')}));
 if(handlingUpgrade.handling!=='1'||handlingUpgrade.money!=='200')throw new Error('Garaj yol tutuş yükseltmesi veya para düşümü başarısız: '+JSON.stringify(handlingUpgrade));
 await page.locator('#close').click();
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
 if(!ui.canvas||!ui.canvasWidth||!ui.canvasHeight)throw new Error('WebGL canvas oluşturulamadı');
 if(ui.hud==='none'||ui.menu!=='none')throw new Error('Oyun arayüzü doğru açılmadı');
 if(!ui.mobileMedia||ui.viewportWidth!==390)throw new Error('Mobil CSS görünümü uygulanmadı');
 if(errors.length)throw new Error('Tarayıcı hataları: '+errors.join(' | '));
 if(models.some(x=>x.status!==200))throw new Error('Model indirme hatası: '+JSON.stringify(models));
 if(models.length<4)throw new Error('Dört modelin hepsi yüklenmedi: '+JSON.stringify(models));
 await page.locator('#mapBtn').click();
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
 const missionBefore=await page.evaluate(()=>window.__MRK_DEBUG.missionIndex);
 const balanceBefore=await page.locator('#cash').textContent();
 await page.evaluate(()=>{const debug=window.__MRK_DEBUG;debug.setPlayerPosition(34,0,-34)});
 await page.waitForFunction(()=>window.__MRK_DEBUG.missionIndex===1,{timeout:5000});
 const missionAfter=await page.evaluate(()=>window.__MRK_DEBUG.missionIndex);
 const balanceAfter=await page.locator('#cash').textContent();
 if(missionAfter!==missionBefore+1||balanceAfter===balanceBefore)throw new Error('First mission progression or reward failed');
 await page.evaluate(()=>window.__MRK_DEBUG.setPlayerPosition(-34,0,-34));
 await page.waitForFunction(()=>window.__MRK_DEBUG.missionIndex===2,{timeout:5000});
 await page.evaluate(()=>window.__MRK_DEBUG.setPlayerPosition(-34,0,34));
 await page.waitForFunction(()=>window.__MRK_DEBUG.missionIndex===3,{timeout:5000});
 const finalProgress=await page.evaluate(()=>({index:window.__MRK_DEBUG.missionIndex,money:localStorage.getItem('mrkMoney'),done:localStorage.getItem('mrkMissionDone')}));
 if(finalProgress.index!==3||finalProgress.money!=='1300'||finalProgress.done!=='1')throw new Error('All mission rewards or completion save failed: '+JSON.stringify(finalProgress));
 await page.locator('#homeBtn').click();
 if(!(await page.locator('#panel').evaluate(e=>e.classList.contains('open'))))throw new Error('Property panel did not open');
 await page.locator('#home_apartment').click();
 const propertySave=await page.evaluate(()=>({owned:JSON.parse(localStorage.getItem('mrkOwnedHomes')||'[]'),active:localStorage.getItem('mrkActiveHome'),money:localStorage.getItem('mrkMoney')}));
 if(!propertySave.owned.includes('apartment')||propertySave.active!=='apartment'||propertySave.money!=='400')throw new Error('Home purchase or save failed: '+JSON.stringify(propertySave));
 if(!(await page.locator('#home_villa').isDisabled()))throw new Error('Unaffordable property purchase was not blocked');
 await page.locator('#home_villa').evaluate(el=>el.click());
 const villaBalance=await page.evaluate(()=>localStorage.getItem('mrkMoney'));
 if(villaBalance!=='400')throw new Error('Unaffordable property purchase changed the balance');
 await page.locator('#close').click();
 await page.locator('#businessBtn').click();
 if(!(await page.locator('#panel').evaluate(e=>e.classList.contains('open'))))throw new Error('Business panel did not open');
 await page.locator('#business_kiosk').click();
 const businessPurchase=await page.evaluate(()=>({owned:JSON.parse(localStorage.getItem('mrkOwnedBusinesses')||'[]'),money:localStorage.getItem('mrkMoney')}));
 if(!businessPurchase.owned.includes('kiosk')||businessPurchase.money!=='100')throw new Error('Business purchase or balance update failed: '+JSON.stringify(businessPurchase));
 await page.evaluate(()=>window.__MRK_DEBUG.setBusinessLastClaim(Date.now()-86401000));
 if(await page.locator('#collectIncome').isDisabled())throw new Error('Daily income was not enabled after one day');
 await page.locator('#collectIncome').click();
 const incomeClaim=await page.evaluate(()=>({money:localStorage.getItem('mrkMoney'),last:localStorage.getItem('mrkBusinessLastClaim')}));
 if(incomeClaim.money!=='220'||Number(incomeClaim.last)<Date.now()-5000)throw new Error('Daily income collection or persistence failed: '+JSON.stringify(incomeClaim));

 await page.locator('#dailyRewardBtn').click();
 const rewardBefore=await page.evaluate(()=>({money:localStorage.getItem('mrkMoney'),xp:Number(localStorage.getItem('mrkExperience')||0)}));
 await page.locator('#claimDaily').click();
 const dailyReward=await page.evaluate(()=>({money:localStorage.getItem('mrkMoney'),xp:Number(localStorage.getItem('mrkExperience')||0),level:localStorage.getItem('mrkPlayerLevel'),date:localStorage.getItem('mrkDailyRewardDate'),today:new Date().toLocaleDateString('en-CA')}));
 if(Number(dailyReward.money)!==Number(rewardBefore.money)+250||dailyReward.xp!==rewardBefore.xp+50||dailyReward.date!==dailyReward.today)throw new Error('Daily reward money/XP/save failed: '+JSON.stringify({rewardBefore,dailyReward}));
 if(!(await page.locator('#claimDaily').isDisabled()))throw new Error('Daily reward could be claimed more than once');
 await page.locator('#close').click();
 await page.locator('#character').click();
 const characterPanel=await page.locator('#panelBody').textContent();
 if(!characterPanel.includes('Seviye')||!characterPanel.includes('XP')||!characterPanel.includes(String(dailyReward.xp)))throw new Error('Character level/XP panel did not show updated progress: '+characterPanel);

 await page.locator('#close').click();
 await page.locator('#carBtn').click();
 await page.waitForFunction(()=>document.querySelector('#toast')?.textContent.includes('Araca bindin'));
 await page.locator('#carBtn').click();
 await page.waitForFunction(()=>document.querySelector('#toast')?.textContent.includes('Araçtan indin'));
 if(errors.length)throw new Error('Etkileşimlerden sonra tarayıcı hatası: '+errors.join(' | '));
 console.log(JSON.stringify({result:'PASS',ui,models,consoleErrors:errors,interactions:['start','pedestrian/traffic/city density','character panel','map open/close','garage upgrade purchase','mission progression and reward','enter vehicle','exit vehicle']},null,2));
}catch(e){
 await page.screenshot({path:'artifacts/mobile-game-failure.png',fullPage:true}).catch(()=>{});
 console.error(JSON.stringify({result:'FAIL',error:e.message,models,consoleErrors:errors},null,2));
 process.exitCode=1;
}finally{await browser.close();}
