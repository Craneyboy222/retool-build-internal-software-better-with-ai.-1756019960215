import { test, expect } from '@playwright/test';

test('End-to-End: User can create and view a project', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await page.fill('input[name="email"]', 'user@example.com');
  await page.fill('input[name="password"]', 'password');
  await page.click('text=Login');

  await page.click('text=Create Project');
  await page.fill('input[name="name"]', 'E2E Test Project');
  await page.fill('textarea[name="description"]', 'This is a test project');
  await page.click('text=Save');

  const projectName = await page.innerText('text=E2E Test Project');
  expect(projectName).toBe('E2E Test Project');
});