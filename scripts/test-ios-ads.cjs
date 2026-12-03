const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('www/index.html','utf8');
for(const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
const block=html.slice(html.indexOf('  const IOS_AD_MODE'),html.indexOf('  const AdManager = isIOS()'));
async function setup(mode, consent={status:'NOT_REQUIRED',canRequestAds:true,privacyOptionsRequirementStatus:'NOT_REQUIRED'}, fail=false, storage=new Map()){
 let now=Date.UTC(2026,11,3,1),busy=false; const calls=[];
 const ad={initialize:async()=>calls.push(['init']),requestConsentInfo:async()=>consent,showBanner:async o=>calls.push(['banner',o]),prepareInterstitial:async o=>{calls.push(['prepare',o]);if(fail)throw Error('mock no fill');},showInterstitial:async()=>calls.push(['show'])};
 class Clock extends Date{constructor(...a){super(...(a.length?a:[now]));}static now(){return now;}}
 const ctx={window:{Capacitor:{Plugins:{AdMob:ad}}},isNativeApp:()=>true,isIOS:()=>true,AD_UNIT_BANNER_IOS:'real-banner',AD_UNIT_INTERSTITIAL_IOS:'real-full',document:{body:{classList:{add(){}}},visibilityState:'visible'},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},Date:Clock,console:{warn(){}},isDrawBusy:()=>busy,currentPage:()=> 'play'};
 vm.createContext(ctx);vm.runInContext(block.replace("const IOS_AD_MODE = 'test'",`const IOS_AD_MODE = '${mode}'`)+'\nthis.manager=IOSAdManager;',ctx);
 const m=ctx.manager;await m.init();await m.init();await new Promise(setImmediate);
 return {calls,m,advance:()=>{now+=16*60*1000;},busy:v=>busy=v,draw:async(n=20,kind='group')=>{for(let i=0;i<n;i++)m.notifyDrawComplete(kind);m.resultClosed();await new Promise(setImmediate);}};
}
(async()=>{
 let x=await setup('off');assert.equal(x.calls.length,0);
 x=await setup('banner',{status:'UNKNOWN',canRequestAds:false});assert.equal(x.calls.length,1);
 x=await setup('banner');assert.deepEqual(x.calls.map(c=>c[0]),['init','banner']);
 x=await setup('test');assert.equal(x.calls[1][1].adId,'ca-app-pub-3940256099942544/2934735716');assert.equal(x.calls[2][1].adId,'ca-app-pub-3940256099942544/4411468910');assert.equal(x.calls[1][1].adSize,'BANNER');
 await x.draw(19);assert.equal(x.calls.filter(c=>c[0]==='show').length,0);x.m.notifyDrawComplete('group');assert.equal(x.calls.filter(c=>c[0]==='show').length,0);x.m.resultClosed();await new Promise(setImmediate);assert.equal(x.calls.filter(c=>c[0]==='show').length,1);
 await x.draw();assert.equal(x.calls.filter(c=>c[0]==='show').length,1);x.advance();await x.draw();await x.draw(1);assert.equal(x.calls.filter(c=>c[0]==='show').length,2);x.advance();await x.draw();await x.draw(1);assert.equal(x.calls.filter(c=>c[0]==='show').length,3);x.advance();await x.draw();await x.draw(1);assert.equal(x.calls.filter(c=>c[0]==='show').length,3);
 x=await setup('test');x.busy(true);await x.draw(30,'independent');assert.equal(x.calls.filter(c=>c[0]==='show').length,0);x.busy(false);await x.draw(1,'independent');assert.equal(x.calls.filter(c=>c[0]==='show').length,1);
 x=await setup('test',undefined,true);await x.draw();assert.equal(x.calls.filter(c=>c[0]==='show').length,0);
 console.log('PASS: inline JS syntax; off; consent denial; banner only; demo IDs; fixed banner; draw count; close only; interval; daily cap; busy guard; no fill');
})().catch(e=>{console.error(e);process.exitCode=1;});
