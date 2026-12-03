import { expect, test } from '@playwright/test'

test('create a vocabulary entry, see it in the list, then delete it', async ({ page }) => {
  const word = `E2E${Date.now()}`
  const meaning = `meaning-${Date.now()}`

  await page.goto('/')
  await page.getByRole('button', { name: 'Từ vựng' }).click()

  await page.getByLabel('Từ (Kanji)').fill(word)
  await page.getByLabel('Nghĩa').fill(meaning)
  await page.getByRole('button', { name: 'Thêm' }).click()

  const entry = page.getByRole('listitem').filter({ hasText: word })
  await expect(entry).toBeVisible()
  await expect(entry).toContainText(meaning)

  page.on('dialog', (dialog) => dialog.accept())
  await entry.getByRole('button', { name: 'Xóa' }).click()

  await expect(page.getByRole('listitem').filter({ hasText: word })).toHaveCount(0)
})
