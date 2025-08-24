import { test, expect } from '@playwright/test';

test.describe('User Management', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'AdminPassword123');
    await page.click('button[type="submit"]');
    await page.goto('/users');
  });

  test('should create a new user', async ({ page }) => {
    await page.click('button#add-user');
    await page.fill('input[name="name"]', 'New User');
    await page.fill('input[name="email"]', 'newuser@example.com');
    await page.selectOption('select[name="role"]', 'user');
    await page.click('button#save-user');
    await expect(page.locator('table#users')).toContainText('newuser@example.com');
  });

  test('should edit a user', async ({ page }) => {
    await page.click('table#users >> text=newuser@example.com');
    await page.click('button#edit-user');
    await page.fill('input[name="name"]', 'Updated User');
    await page.click('button#save-user');
    await expect(page.locator('table#users')).toContainText('Updated User');
  });

  test('should delete a user', async ({ page }) => {
    await page.click('table#users >> text=Updated User');
    await page.click('button#delete-user');
    await page.click('button#confirm-delete');
    await expect(page.locator('table#users')).not.toContainText('Updated User');
  });
});