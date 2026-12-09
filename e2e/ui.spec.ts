import { expect, test, type Page } from '@playwright/test'

const vocabulary = [
  { id: '1', word: '学生', reading: 'がくせい', meaning: 'student', createdAt: '2026-12-08T00:00:00.000Z' },
  { id: '2', word: '図書館', reading: 'としょかん', meaning: 'library', createdAt: '2026-12-08T00:00:00.000Z' },
  { id: '3', word: '言葉', reading: 'ことば', meaning: 'word; language', createdAt: '2026-12-08T00:00:00.000Z' },
  { id: '4', word: '勉強', reading: 'べんきょう', meaning: 'study; diligence', createdAt: '2026-12-08T00:00:00.000Z' },
]

const dictionary = [
  { slug: 'teacher', word: '先生', reading: 'せんせい', meanings: ['teacher; instructor'] },
  ...vocabulary.map((entry) => ({
    slug: entry.id, word: entry.word, reading: entry.reading, meanings: [entry.meaning],
  })),
  { slug: 'japanese', word: '日本語', reading: 'にほんご', meanings: ['Japanese language'] },
  { slug: 'school', word: '学校', reading: 'がっこう', meanings: ['school'] },
  { slug: 'cat', word: '猫', reading: 'ねこ', meanings: ['cat'] },
]

const questions = [
  { id: '1', word: '学生', reading: 'がくせい', options: ['library', 'student', 'word; language', 'study; diligence'], correctMeaning: 'student' },
  { id: '2', word: '図書館', reading: 'としょかん', options: ['library', 'student', 'word; language', 'study; diligence'], correctMeaning: 'library' },
]

async function mockApi(page: Page) {
  await page.route('**/api/**', async (route) => {
    const pathname = new URL(route.request().url()).pathname
    if (pathname === '/api/vocab') return route.fulfill({ json: vocabulary })
    if (pathname === '/api/dictionary/search') return route.fulfill({ json: { data: dictionary } })
    if (pathname === '/api/quiz') return route.fulfill({ json: { questions } })
    return route.fulfill({ status: 404, json: { error: 'Unexpected test request' } })
  })
}

async function searchDictionary(page: Page) {
  await page.getByLabel('Từ khóa tra từ điển').fill('study')
  await page.getByRole('button', { name: 'Tra', exact: true }).click()
  await expect(page.locator('.result-card')).toHaveCount(8)
}

async function expectNoHorizontalOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => document.documentElement.clientWidth),
  )
}

test.beforeEach(async ({ page }) => {
  await mockApi(page)
})

test('saving a result at the bottom of a mobile list brings the confirmation form into view', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')
  await searchDictionary(page)
  await page.getByRole('button', { name: 'Lưu vào từ vựng' }).last().click()

  const word = page.getByLabel('Từ (Kanji)')
  await expect(word).toHaveValue('猫')
  await expect(word).toBeFocused()
  await expect(word).toBeInViewport()
  const bounds = await word.boundingBox()
  const navBounds = await page.getByRole('navigation').boundingBox()
  expect(bounds!.y + bounds!.height).toBeLessThan(navBounds!.y)
})

test('switching mobile navigation resets the reading position and focuses the new heading', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')
  await searchDictionary(page)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.getByRole('navigation').getByRole('button', { name: 'Từ vựng', exact: true }).click()

  const title = page.getByRole('heading', { name: 'Quản lý từ vựng' })
  await expect(title).toBeInViewport()
  await expect(title).toBeFocused()
})

test('quiz shortcuts stay inside the quiz and feedback waits for explicit advance', async ({ page }) => {
  let scoreAttempts = 0
  await page.route('**/api/quiz/score', async (route) => {
    expect(route.request().postDataJSON()).toEqual({ answers: [
      { id: '1', answer: 'library' }, { id: '2', answer: 'library' },
    ] })
    scoreAttempts += 1
    if (scoreAttempts === 1) return route.fulfill({ status: 500, json: { error: 'Try again' } })
    return route.fulfill({ json: { score: 1, total: 2, results: [
      { id: '1', word: '学生', correctMeaning: 'student', selected: 'library', correct: false },
      { id: '2', word: '図書館', correctMeaning: 'library', selected: 'library', correct: true },
    ] } })
  })
  await page.goto('/')
  await page.getByRole('button', { name: 'Quick Quiz', exact: true }).click()
  await expect(page.getByText('Câu 1 / 2')).toBeVisible()
  const navigationButton = page.getByRole('navigation').getByRole('button', { name: 'Tra từ', exact: true })
  await navigationButton.focus()
  await page.keyboard.press('1')
  await expect(page.getByRole('button', { name: 'library', exact: true })).toBeEnabled()
  await page.keyboard.press('ArrowRight')
  await expect(navigationButton).toBeFocused()

  await page.locator('.quiz-word').focus()
  await page.keyboard.press('1')
  await expect(page.locator('.option--wrong')).toContainText('library')
  await expect(page.locator('.option--correct')).toContainText('student')
  await expect(page.getByRole('button', { name: 'Câu tiếp' })).toBeFocused()
  await page.waitForTimeout(1100)
  await expect(page.getByText('Câu 1 / 2')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.getByText('Câu 2 / 2')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('button', { name: 'library', exact: true })).toBeFocused()
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: 'Câu tiếp' }).click()
  await expect(page.getByRole('alert')).toHaveText('Không thể chấm điểm quiz.')
  await page.getByRole('button', { name: 'Câu tiếp' }).click()
  await expect(page.locator('.score')).toContainText('1 / 2')
  await expect(page.getByRole('heading', { name: 'Quick Quiz' })).toBeFocused()
  await page.getByRole('button', { name: 'Làm lại' }).click()
  await expect(page.getByText('Câu 1 / 2')).toBeVisible()
  await expect(page.getByRole('button', { name: 'library', exact: true })).toBeEnabled()
})

for (const width of [375, 768, 1440]) {
  test(`dictionary, vocabulary and quiz fit a ${width}px viewport`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: width === 375 ? 667 : 1000 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await searchDictionary(page)
    await page.evaluate(() => document.fonts.ready.then(() => undefined))
    await expectNoHorizontalOverflow(page)
    await page.screenshot({ path: testInfo.outputPath('dictionary.png'), fullPage: true, animations: 'disabled' })

    await page.getByRole('navigation').getByRole('button', { name: 'Từ vựng', exact: true }).click()
    await expect(page.locator('.vocab-card')).toHaveCount(4)
    await expectNoHorizontalOverflow(page)
    await page.screenshot({ path: testInfo.outputPath('vocabulary.png'), fullPage: true, animations: 'disabled' })

    await page.getByRole('navigation').getByRole('button', { name: 'Quick Quiz', exact: true }).click()
    await expect(page.getByText('Câu 1 / 2')).toBeVisible()
    await page.getByRole('button', { name: 'library', exact: true }).click()
    const next = page.getByRole('button', { name: 'Câu tiếp' })
    await expect(next).toBeFocused()
    await expectNoHorizontalOverflow(page)
    if (width === 375) {
      const bounds = await next.boundingBox()
      const navBounds = await page.getByRole('navigation').boundingBox()
      expect(bounds!.y + bounds!.height).toBeLessThan(navBounds!.y)
    }
    // Full-page capture otherwise paints offscreen fixed elements at the old scroll position.
    await page.evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({ path: testInfo.outputPath('quiz.png'), fullPage: true, animations: 'disabled' })
  })
}
