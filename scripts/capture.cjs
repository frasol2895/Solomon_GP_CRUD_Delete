const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({viewport:{width:1366,height:768}});
    await page.goto('http://127.0.0.1:4200/');
    const rows = page.locator('tbody tr');
    await page.getByText('Simon Holmes', {exact:true}).waitFor();
    const initial = await rows.allTextContents();
    await page.getByRole('link',{name:'Add Book'}).click();
    const book = {ISBN:'9780000000040',Title:'Building My First MEAN Booklist',Author:'Frank Solomon',Description:'A practice guide to creating and reading book records.','Published Year':'2026',Publisher:'SDC360 Practice Press'};
    for(const [label,value] of Object.entries(book)) await page.getByLabel(label,{exact:true}).fill(value);
    const saved = page.waitForResponse(r=>r.request().method()==='POST' && r.url().endsWith('/add-book'));
    await page.getByRole('button',{name:'Add Book'}).click();
    const id = (await (await saved).json())._id;
    const row = rows.filter({hasText:id});
    await row.getByRole('button',{name:'Delete'}).waitFor();
    const shot = name => page.screenshot({path:path.resolve(__dirname,'..',name+'.png')});
    await shot('01-before-delete');
    const deleted = page.waitForResponse(r=>r.request().method()==='DELETE' && r.url().endsWith('/delete-book/'+id));
    await row.getByRole('button',{name:'Delete'}).click();
    assert.equal((await deleted).status(),200);
    await row.waitFor({state:'detached'});
    await page.reload();
    await page.getByText('Simon Holmes',{exact:true}).waitFor();
    assert.deepEqual(await rows.allTextContents(),initial);
    await shot('02-after-delete');
  } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});

