import { test, expect } from '@playwright/test'

// Vorher lokal einmalig: npx playwright install

test('Deep-Link stellt exakt dieselbe Ansicht her', async ({ page }) => {
  await page.goto('/?q=export&sort=priority&dir=desc&page=2')
  await expect(page.getByLabel('Filter')).toHaveValue('export')
  await expect(page.getByText('Seite 2 /')).toBeVisible()
})

test('Reload behaelt die Ansicht', async ({ page }) => {
  await page.goto('/?q=login')
  await page.reload()
  await expect(page.getByLabel('Filter')).toHaveValue('login')
})

test('Zurueck-Button stellt den vorherigen Zustand wieder her', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Filter').fill('sync')
  await expect(page).toHaveURL(/q=sync/)
  await page.goBack()
  await expect(page.getByLabel('Filter')).toHaveValue('')
})
