import {test,expect} from '@playwright/test';
import {departments} from '../../src/data/content';
import {tools} from '../../src/data/tools';
import {cases} from '../../src/data/scenarios';
import {articles} from '../../src/data/insights';
const base='/AIAB/';
const route=(name:string)=>base+name.replace(/^\/+|\/+$/g,'')+(name.replace(/\//g,'')?'/':'');
const main=['','services','solutions','architecture','agents','tools','integrations','industries','methodology','cases','insights','assessment','calculator','builder','security','about','contact','privacy'];
test('all 81 pages and their assets load below GitHub Pages subpath',async({page})=>{
 test.setTimeout(240000);
 const errors:string[]=[];const failures:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400&&r.url().includes('127.0.0.1:4173')&&r.url().includes('/_next/'))failures.push(r.url()+' '+r.status())});
 for(const name of [...main,...departments.map(x=>'solutions/'+x.slug),...tools.map(x=>'tools/'+x.slug),...cases.map(x=>'cases/'+x.slug),...articles.map(x=>'insights/'+x.slug)]){
  const r=await page.goto(route(name),{waitUntil:'domcontentloaded'});expect(r?.status(),name).toBe(200);await expect(page.locator('h1'),name).toBeVisible();
  expect(await page.locator('a[href^="/"]:not([href^="/AIAB/"]):not([href="/AIAB"])').count(),name+' unprefixed navigation').toBe(0);
 }
 expect(errors).toEqual([]);expect(failures).toEqual([]);
});
test('real navigation and browser back preserve prefix',async({page})=>{
 await page.goto(base);
 await page.getByRole('link',{name:'Исследовать возможности AI →'}).click();await expect(page).toHaveURL(/\/AIAB\/solutions\/?$/);
 await page.goBack();await expect(page).toHaveURL(/\/AIAB\/$/);
 await page.getByRole('button',{name:'Меню ☰'}).click();await expect(page.locator('#mega-menu')).toBeVisible();await page.locator('#mega-menu').getByRole('link',{name:'Калькулятор ROI ↗'}).click();await expect(page).toHaveURL(/\/AIAB\/calculator\/?$/);await expect(page.getByText('170%',{exact:true})).toBeVisible();
});
test('responsive page and live WebGL',async({page},info)=>{
 await page.setViewportSize({width:390,height:900});await page.goto(base);await expect(page.locator('.scene-fallback').first()).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)).toBe(false);
 await page.emulateMedia({reducedMotion:'no-preference'});await page.setViewportSize({width:1440,height:900});await page.goto(base);await expect(page.locator('.scene canvas').first()).toBeVisible({timeout:20000});expect(await page.locator('.scene canvas').first().evaluate((c:HTMLCanvasElement)=>{const gl=c.getContext('webgl2');return !!gl&&!gl.isContextLost()})).toBe(true);
 await page.screenshot({path:info.outputPath('home-webgl.png')});
});
test('catalog, ROI and builder work from nested routes',async({page})=>{
 await page.goto(route('tools'));await page.getByPlaceholder('Название или возможность').fill('Qdrant');await expect(page.locator('article.tile')).toHaveCount(1);await page.getByRole('button',{name:'Сравнить',exact:true}).click();await expect(page.getByRole('heading',{name:'Сравнение',exact:true})).toBeVisible();
 await page.goto(route('calculator'));await expect(page.getByText('170%',{exact:true})).toBeVisible();await page.getByLabel('Первоначальное внедрение, ₽').fill('0');await expect(page.getByText('Н/Д',{exact:true})).toBeVisible();
 await page.goto(route('builder'));await page.getByLabel('Класс данных').selectOption('sensitive');await page.getByLabel('Развёртывание').selectOption('cloud');await page.getByRole('button',{name:'Сформировать →'}).click();await expect(page.getByText('Рекомендуемое размещение: LOCAL')).toBeVisible();const download=page.waitForEvent('download');await page.getByRole('button',{name:'SVG',exact:true}).click();expect((await download).suggestedFilename()).toBe('aiab-architecture.svg');
});
test('assessment and agent demonstration are functional',async({page})=>{
 await page.goto(route('assessment'));for(let i=0;i<8;i++){const unknown=page.getByRole('button',{name:'Не знаю',exact:true});for(let j=0;j<4;j++)await unknown.nth(j).click();if(i<7)await page.getByRole('button',{name:'Далее →'}).click()}await expect(page.getByRole('button',{name:'Выгрузить PDF / печать'})).toBeEnabled();
 await page.goto(route('agents'));await page.getByRole('button',{name:'Начать'}).click();for(let i=1;i<8;i++)await page.getByRole('button',{name:'Следующий шаг'}).click();await expect(page.getByText('Черновик сформирован',{exact:true})).toBeVisible();
});
test('public demo is not indexed and does not send contact data',async({page})=>{
 const requests:string[]=[];page.on('request',r=>{if(r.url().includes('/api/contact'))requests.push(r.url())});
 await page.goto(route('contact'));await expect(page.getByRole('heading',{name:'Приём заявок пока не включён'})).toBeVisible();await expect(page.locator('meta[name=robots]')).toHaveAttribute('content',/noindex/);const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Скачать пустой бриф'}).click();expect((await dl).suggestedFilename()).toBe('aiab-project-brief.txt');expect(requests).toEqual([]);
});
