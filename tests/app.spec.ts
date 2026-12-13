import {test,expect} from '@playwright/test';
test('real worker, interaction, preview, undo, redo, persistence and camera',async({page})=>{
 const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));await page.goto('/');await page.evaluate(()=>localStorage.clear());await page.reload();await expect(page.getByText('Rubik đã hoàn thành')).toBeVisible();
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('cubelab')!).state);
 const initial=await state();await page.keyboard.press('r');await expect(page.getByText('Đã kiểm chứng lời giải')).toBeVisible({timeout:90000});const moved=await state();expect(moved).not.toBe(initial);
 await page.getByRole('button',{name:'Xem trước',exact:true}).click();await page.waitForTimeout(1200);expect(await state()).toBe(moved);
 await page.getByRole('button',{name:'Undo',exact:true}).click();await expect(page.getByText('Rubik đã hoàn thành')).toBeVisible();expect(await state()).toBe(initial);
 await page.getByRole('button',{name:'Redo',exact:true}).click();await expect(page.getByText('Đã kiểm chứng lời giải')).toBeVisible();expect(await state()).toBe(moved);
 await page.reload();await expect(page.getByText('Đã kiểm chứng lời giải')).toBeVisible({timeout:90000});expect(await state()).toBe(moved);
 const canvas=page.locator('canvas');const box=(await canvas.boundingBox())!;await page.mouse.move(box.x+20,box.y+90);await page.mouse.down();await page.mouse.move(box.x+100,box.y+140,{steps:15});await page.mouse.up();expect(await state()).toBe(moved);
 await page.getByRole('button',{name:'Tự động giải',exact:true}).click();await expect(page.getByText('Rubik đã hoàn thành')).toBeVisible({timeout:90000});
 await page.screenshot({path:'tests/screenshots/desktop.png',fullPage:true});expect(errors).toEqual([]);
});
test('mobile and all destinations',async({page})=>{await page.goto('/');for(const name of ['Học giải Rubik','CFOP','Thư viện công thức','Nhập Rubik thật','Thống kê','Cài đặt','Xoay tự do']){await page.getByRole('button',{name,exact:true}).click();await expect(page.locator('main')).toBeVisible();}await page.setViewportSize({width:390,height:844});await expect(page.locator('canvas')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.screenshot({path:'tests/screenshots/mobile.png',fullPage:true});});
test('sticker drag commits a turn and user deviation gets a fresh solution',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Đặt lại',exact:true}).click();
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('cubelab')!).state);const initial=await state();await page.evaluate(()=>window.scrollTo(0,0));await page.waitForTimeout(2000);await page.screenshot({path:'tests/screenshots/drag-before.png'});const b=(await page.locator('canvas').boundingBox())!;
 await page.mouse.move(b.x+b.width*.34,b.y+b.height*.48);await page.mouse.down();await page.mouse.move(b.x+b.width*.34+80,b.y+b.height*.48,{steps:12});await page.mouse.up();
 await expect.poll(state,{timeout:15000}).not.toBe(initial);await expect(page.getByText('Đã kiểm chứng lời giải')).toBeVisible({timeout:90000});
 await page.keyboard.press('f');await expect(page.getByText('Đã kiểm chứng lời giải')).toBeVisible({timeout:90000});await page.getByRole('button',{name:'Tự động giải',exact:true}).click();
 await expect(page.getByText('Rubik đã hoàn thành')).toBeVisible({timeout:90000});
});








