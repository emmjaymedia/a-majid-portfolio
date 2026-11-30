// Run with Playwright available: NODE_PATH=/tmp/portfolio-browser/node_modules node review/verify-distortion.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const output = path.join(__dirname,'distortion');
const origin = process.env.PORTFOLIO_URL || 'http://127.0.0.1:3001';
const reports = [];
(async () => {
  const browser = await chromium.launch({executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
  try {
    for (const width of [1440,768,390]) {
      const context = await browser.newContext({viewport:{width,height:1000},deviceScaleFactor:1});
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('console',m=>{if(m.type()==='warning' && /WebGL|distortion/i.test(m.text())) errors.push(m.text());});
      await page.addInitScript(()=>{
        window.meshDraws=0;
        const original=WebGLRenderingContext.prototype.drawArrays;
        WebGLRenderingContext.prototype.drawArrays=function(...args){window.meshDraws++;return original.apply(this,args);};
      });
      for (const route of ['/', '/work', '/projects/syndicate','/about']) {
        await page.goto(origin+route,{waitUntil:'networkidle'});
        await page.waitForTimeout(2100);
        assert.equal(await page.locator('.viewport-distortion').count(),1,'one shared renderer');
        if (route === '/') {
          const last = page.locator('.project-card').last();
          const jump = await last.evaluate(e=>e.getBoundingClientRect().bottom+scrollY-12);
          await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),jump);
          await page.waitForTimeout(1000);
          assert.equal(await last.evaluate(e=>getComputedStyle(e).opacity),'1','thin card reveals after fast jump');
          await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}));
          await page.waitForTimeout(300);
        }

        const total=await page.evaluate(()=>document.documentElement.scrollHeight-innerHeight);
        const steps=[];
        // Small increments and direction reversals exercise both viewport boundaries.
        for (const direction of [1,-1]) {
          const start=direction===1?0:Math.min(total,2200);
          const end=direction===1?Math.min(total,2200):0;
          for(let y=start;direction===1?y<=end:y>=end;y+=direction*50) {
            await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);
            await page.waitForTimeout(30);
            const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,ready:document.querySelectorAll('.distortion-ready').length}));
            assert.equal(state.overflow,false,`${width} ${route} overflow at ${y}`);
            steps.push({y,direction,...state});
          }
        }
        // Large jumps exercise entry/exit culling and velocity decay.
        for (const y of [total,0,1400,300,total/2,600]) {
          await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);
          await page.waitForTimeout(90);
        }
        await page.waitForTimeout(1100);
        const before=await page.evaluate(()=>window.meshDraws);
        await page.waitForTimeout(250);
        assert.equal(await page.evaluate(()=>window.meshDraws),before,'renderer sleeps at rest');
        assert.ok(await page.locator('.distortion-ready').count()>0,'surfaces rendered');
        const label=route==='/'?'home':route.split('/').pop();
        await page.screenshot({path:path.join(output,`${label}-${width}.png`)});
        if(route==='/') {
          const card=page.locator('.project-card-link').first();
          await card.scrollIntoViewIfNeeded();
          await card.hover(); await page.waitForTimeout(750);
          assert.ok(await card.locator('img').evaluate(e=>parseFloat(getComputedStyle(e).scale)>1.05),'hover zoom preserved');
          await page.mouse.move(0,0);
          await card.focus(); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
          assert.equal(await card.evaluate(e=>e.matches(':focus-visible')),true);
          assert.equal(await card.evaluate(e=>getComputedStyle(e).outlineStyle),'solid');
          await page.screenshot({path:path.join(output,`focus-${width}.png`)});
          await card.click(); await page.waitForURL('**/projects/syndicate'); await page.waitForTimeout(900);
          assert.equal(await page.locator('.viewport-distortion').count(),1,'route cleanup');
          await page.goBack(); await page.waitForTimeout(900);
        }
        reports.push({width,route,scrollSamples:steps.length,slowBothDirections:true,fastJumps:true,idleRenderer:true,noOverflow:true});
      }
      await page.goto(origin,{waitUntil:'networkidle'});await page.waitForTimeout(2200);
      await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(300);
      assert.equal(await page.locator('.viewport-distortion').count(),0);
      assert.equal(await page.locator('.distortion-ready').count(),0);
      assert.equal(await page.locator('.card-image img').first().evaluate(e=>getComputedStyle(e).opacity),'1');
      await page.screenshot({path:path.join(output,`reduced-${width}.png`)});
      await page.emulateMedia({reducedMotion:'no-preference'});await page.waitForTimeout(1100);
      assert.equal(await page.locator('.viewport-distortion').count(),1);
      await page.evaluate(()=>document.querySelector('.viewport-distortion').getContext('webgl').getExtension('WEBGL_lose_context').loseContext());
      await page.waitForTimeout(200);
      assert.equal(await page.locator('.distortion-ready').count(),0,'context loss restores originals');
      await page.evaluate(()=>scrollTo({top:500,behavior:'instant'}));await page.waitForTimeout(200);
      assert.equal(await page.locator('.distortion-ready').count(),0);
      assert.deepEqual(errors,[],'no browser runtime/shader errors');
      reports.push({width,reducedMotion:true,livePreferenceChange:true,contextLossFallback:true,errors});
      await context.close();
    }
    for (const fallback of ['no-webgl','no-javascript']) {
      const page=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:fallback!=='no-javascript'});
      if(fallback==='no-webgl')await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /^webgl/.test(type)?null:original.call(this,type,...args);};});
      await page.goto(origin,{waitUntil:'networkidle'});await page.waitForTimeout(1800);
      assert.equal(await page.locator('.distortion-ready').count(),0);
      assert.equal(await page.locator('.card-image img').first().evaluate(e=>getComputedStyle(e).opacity),'1');
      await page.locator('.project-card-link').first().click();await page.waitForURL('**/projects/syndicate');
      reports.push({fallback,readableImages:true,cardNavigation:true});await page.close();
    }
    fs.writeFileSync(path.join(output,'checks.json'),JSON.stringify(reports,null,2));
    console.log(JSON.stringify(reports,null,2));
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
