const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const site = Object.values(require('./sites.json'))[0].site;
const buyer = site.includes('sourceloom');
const file = buyer ? '/apparel-quote-brief.txt' : '/employer-hiring-brief.txt';
(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    for (const width of [360, 1366]) {
      const page = await browser.newPage({viewport:{width,height:850}, serviceWorkers:'block'});
      let tags = 0;
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        if (url.hostname.includes('googletagmanager')) tags++;
        return url.origin === site && !url.pathname.includes('collect') && route.request().method() === 'GET' ? route.continue() : route.abort();
      });
      await page.goto(site + (buyer ? '/inquiry' : '/hire'), {waitUntil:'domcontentloaded'});
      await page.getByText('Decline',{exact:true}).click();
      await page.getByText('Analytics settings',{exact:true}).click();
      assert.equal(tags,0);
      await page.getByText(buyer?'Accept analytics':'Allow analytics',{exact:true}).click();
      await page.waitForFunction(()=>window.dataLayer?.length>0);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const events = await page.evaluate(file=>{
        for(const selector of ['a[href="'+file+'"]','a[href^="mailto:"]','a[href^="tel:"]','a[href^="https://wa.me/"]','a[href="/account/register?type=employer"]']){
          const a=document.querySelector(selector);
          if(!a) continue;
          a.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation()},{capture:true,once:true});
          a.click();
        }
        return window.dataLayer.filter(x=>x[0]==='event').map(x=>x[1]);
      },file);
      for (const name of ['email_click','phone_click',...(buyer?['quote_brief_download_click']:['employer_registration_click','hiring_brief_download_click','whatsapp_click'])]) assert(events.includes(name),name);
      const response=await page.request.get(site+file);
      assert(response.ok() && (await response.text()).includes(site));
      console.log(width,'consent and local events passed',events);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
