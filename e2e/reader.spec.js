import { test, expect } from '@playwright/test'

// 每個 test 都是新的瀏覽器環境，IndexedDB 和 localStorage 都是空的
const books = page => page.locator('#books .book-cover')

const addSamples = async page => {
    await page.goto('/')
    await page.click('#samples-btn')
    await expect(books(page)).toHaveCount(2)
}

test('加入範例書；預設不保存，在閱讀頁重新整理會回到清空的書架並說明原因，加回同一本會回到剛才那頁', async ({ page }) => {
    await addSamples(page)
    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    await page.locator('#progress').fill('0.5')
    await expect(page.locator('#percent')).toHaveText(/^[45]\d%$/)
    await expect(page).toHaveURL(/#book=.*&cfi=/)
    const percent = await page.locator('#percent').textContent()
    const title = await page.locator('#book-title').textContent()

    await page.reload()
    await expect(page.locator('#empty')).toBeVisible()
    await expect(page).not.toHaveURL(/#book=/)
    await expect(page.locator('#toast')).toHaveClass(/show/)

    // 範例書就是同一個檔案
    await page.click('#samples-btn')
    await expect(page.locator('#book-title')).toHaveText(title)
    await expect(page.locator('#percent')).toHaveText(percent)
})

// 捲動模式下書本 iframe 蓋到畫面頂端，測到 iframe 裡的座標換算
for (const flow of ['paginated', 'scrolled']) test(`滑鼠移到上下緣叫出工具列，移開收起（${flow}）`, async ({ page }) => {
    await page.addInitScript(flow => localStorage.setItem('settings', JSON.stringify({ flow })), flow)
    await addSamples(page)
    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    const reader = page.locator('#reader')
    const { width, height } = page.viewportSize()
    await page.mouse.move(width / 2, height / 2)
    await page.keyboard.press('Escape')
    await expect(reader).toHaveClass(/chrome-hidden/)
    await page.mouse.move(width / 2, 5)
    await expect(reader).not.toHaveClass(/chrome-hidden/)
    await page.mouse.move(width / 2, height / 2)
    await expect(reader).toHaveClass(/chrome-hidden/)
    await page.mouse.move(width / 2, height - 5)
    await expect(reader).not.toHaveClass(/chrome-hidden/)
})

test('開啟保存後，書、進度和開著的書重新整理都還在', async ({ page }) => {
    await addSamples(page)
    await page.click('#keep-btn')
    await page.click('#confirm-ok')
    await expect(page.locator('html')).toHaveAttribute('data-persist', 'true')

    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    await page.locator('#progress').fill('0.5')
    // 開書時會先定位到正文開頭（約 1%），要等它真的跳到一半
    await expect(page.locator('#percent')).toHaveText(/^[45]\d%$/)
    const percent = await page.locator('#percent').textContent()
    const title = await page.locator('#book-title').textContent()

    // 在閱讀頁重新整理：回到同一本、同一個位置
    await page.reload()
    await expect(page.locator('#book-title')).toHaveText(title)
    await expect(page.locator('#percent')).toHaveText(percent)

    // 回書架：兩本都還在，剛讀的那本標著讀到一半
    await page.click('#back')
    await expect(books(page)).toHaveCount(2)
    await expect(page.locator('.obi[data-state=reading]')).toHaveCount(1)
})

test('刪除書先問過，取消就不刪、焦點回到刪除鈕', async ({ page }) => {
    await addSamples(page)
    const del = page.locator('#books .book-del').first()
    await del.click()
    await page.keyboard.press('Escape')
    await expect(del).toBeFocused()
    await expect(books(page)).toHaveCount(2)

    await del.click()
    await page.click('#confirm-ok')
    await expect(books(page)).toHaveCount(1)
})

test('開了保存而空間不足：說是空間不夠，不是檔案壞掉', async ({ page }) => {
    await page.addInitScript(() => {
        localStorage.setItem('settings', JSON.stringify({ persist: true }))
        const put = IDBObjectStore.prototype.put
        IDBObjectStore.prototype.put = function (...args) {
            if (this.name === 'files') throw new DOMException('full', 'QuotaExceededError')
            return put.apply(this, args)
        }
    })
    await page.goto('/?lang=en')
    await page.click('#samples-btn')
    await expect(page.locator('#toast')).toHaveText('Not enough storage on this device; the remaining books weren’t added')
    await expect(books(page)).toHaveCount(0)
})

test('分頁模式顯示本章第幾頁，翻頁會跟著變', async ({ page }) => {
    await addSamples(page)
    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    const where = page.locator('#page')
    await expect(where).toHaveText(/\d+\D+\d+/)
    const num = async () => +(await where.textContent()).match(/\d+/)[0]
    const before = await num()
    // PageDown 依閱讀順序翻；ArrowRight 在直排書是往回翻
    await page.keyboard.press('PageDown')
    await expect.poll(num).toBe(before + 1)
})

// 數 foliate renderer 的 render()：換底色只改顏色，改字級才重排
test('換底色不重排，改字級才重排', async ({ page }) => {
    await addSamples(page)
    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    await page.evaluate(() => {
        const r = document.querySelector('foliate-view').renderer
        const render = r.render
        window.renders = 0
        r.render = function (...args) {
            window.renders++
            return render.apply(this, args)
        }
    })
    const renders = () => page.evaluate(() => window.renders)
    await page.click('#toc-btn ~ [popovertarget=settings]')
    await page.click('label:has(input[name=theme][value=sepia])')
    await page.click('label:has(input[name=theme][value=dark])')
    expect(await renders()).toBe(0)
    await page.click('[data-step="10"]')
    expect(await renders()).toBe(1)
})

// foliate 的元素在 closed shadow root 裡，直接量書本 iframe 的欄寬
test('邊距設成最小，橫排書每欄變寬', async ({ page }) => {
    await addSamples(page)
    await books(page).nth(1).click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    const colWidth = () => page.frames().at(-1).evaluate(() => parseFloat(getComputedStyle(document.documentElement).columnWidth))
    const before = await colWidth()
    await page.click('#toc-btn ~ [popovertarget=settings]')
    await page.click('label:has(input[name=margin][value=small])')
    await expect.poll(colWidth).toBeGreaterThan(before)
})

test('開書途中回書架：被作廢的那次不會留下書，也不誤報檔案損壞', async ({ page }) => {
    await addSamples(page)
    // 同一個 tick 裡點開再點回書架，回書架一定落在書還在解析的時候
    await page.evaluate(() => {
        document.querySelector('#books .book-cover').click()
        setTimeout(() => document.querySelector('#back').click())
    })
    await expect(page.locator('#library')).toBeVisible()
    // 等被作廢的那次開書跑完
    await page.waitForTimeout(1500)
    await expect(page.locator('#reader')).toBeHidden()
    await expect(page.locator('#viewer foliate-view')).toHaveCount(0)
    await expect(page.locator('#toast')).not.toHaveText(/damaged|損壞|损坏|破損/)
})

// 範例書每一頁都對得到目次，拿掉 relocate 帶的 tocItem 來模擬封面、扉頁這種不屬於任何章節的頁面
test('停在不屬於任何章節的頁面時，目次一樣能用 Tab 進去', async ({ page }) => {
    await page.addInitScript(() => {
        const dispatch = EventTarget.prototype.dispatchEvent
        EventTarget.prototype.dispatchEvent = function (e) {
            if (e.type === 'relocate' && this.localName === 'foliate-view') delete e.detail.tocItem
            return dispatch.call(this, e)
        }
    })
    await addSamples(page)
    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    await expect(page.locator('#chapter')).toHaveText('')
    await page.click('#toc-btn')
    // 第一下到關閉鈕，第二下進目次
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    await expect(page.locator('#toc-list [role=treeitem]:focus')).toHaveCount(1)
})

test('滑鼠從上緣移出視窗後，Esc 一樣收得起工具列', async ({ page }) => {
    await addSamples(page)
    await books(page).first().click()
    await expect(page.locator('.viewer-loading')).toHaveCount(0)
    const reader = page.locator('#reader')
    const { width } = page.viewportSize()
    await page.mouse.move(width / 2, 5)
    await expect(reader).not.toHaveClass(/chrome-hidden/)
    await page.mouse.move(width / 2, -20)
    await page.keyboard.press('Escape')
    await expect(reader).toHaveClass(/chrome-hidden/)
})
