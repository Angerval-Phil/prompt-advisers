const { test, expect } = require('@playwright/test');

test.describe('Prompt Advisers Website', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has correct title', async ({ page }) => {
    await expect(page).toHaveTitle('Prompt Advisers');
  });

  test('displays main heading', async ({ page }) => {
    const heading = page.locator('h1');
    await expect(heading).toContainText('We help companies');
    await expect(heading).toContainText('think');
    await expect(heading).toContainText('with AI');
  });

  test('navigation contains wordmark and contact link', async ({ page }) => {
    const wordmark = page.locator('nav .wordmark');
    await expect(wordmark).toHaveText('Prompt Advisers');

    const contactLink = page.locator('nav .nav-link');
    await expect(contactLink).toHaveText('Get in touch');
    await expect(contactLink).toHaveAttribute('href', '#contact');
  });

  test('displays metrics cards with correct values', async ({ page }) => {
    // Check 50+ engagements
    const engagements = page.locator('.card-2 .metric');
    await expect(engagements).toHaveText('50+');

    // Check 3x ROI
    const roi = page.locator('.card-3 .metric');
    await expect(roi).toHaveText('3x');

    // Check 98% recommendation
    const recommend = page.locator('.card-6 .metric');
    await expect(recommend).toHaveText('98%');
  });

  test('displays all services', async ({ page }) => {
    const services = ['Strategy', 'Prompt Design', 'Implementation', 'Training'];

    for (const service of services) {
      const serviceItem = page.locator('.service-name', { hasText: service });
      await expect(serviceItem).toBeVisible();
    }
  });

  test('contact section is present with form', async ({ page }) => {
    const contactSection = page.locator('#contact');
    await expect(contactSection).toBeVisible();

    // Check form fields
    await expect(page.locator('input[placeholder="Name"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Email"]')).toBeVisible();
    await expect(page.locator('textarea[placeholder="What are you working on?"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toHaveText('Send');
  });

  test('contact email is displayed', async ({ page }) => {
    const email = page.locator('.contact-email');
    await expect(email).toHaveText('hello@promptadvisers.com');
  });

  test('footer displays copyright', async ({ page }) => {
    const footer = page.locator('footer');
    await expect(footer).toContainText('© 2025 Prompt Advisers');
  });

  test('navigation link scrolls to contact section', async ({ page }) => {
    const contactLink = page.locator('nav .nav-link');
    await contactLink.click();

    // Verify we navigated to the contact section
    await expect(page).toHaveURL(/#contact$/);
  });

  test('form requires name and email fields', async ({ page }) => {
    const nameInput = page.locator('input[placeholder="Name"]');
    const emailInput = page.locator('input[placeholder="Email"]');

    await expect(nameInput).toHaveAttribute('required', '');
    await expect(emailInput).toHaveAttribute('required', '');
  });

  test('bento cards have correct labels', async ({ page }) => {
    const whatWeDoCard = page.locator('.card-1');
    await expect(whatWeDoCard).toHaveAttribute('data-label', 'What we do');

    const beliefCard = page.locator('.card-4');
    await expect(beliefCard).toHaveAttribute('data-label', 'Our belief');
  });

  test('statement section displays tagline', async ({ page }) => {
    const statement = page.locator('.statement p');
    await expect(statement).toContainText('Not another AI vendor');
    await expect(statement).toContainText('A thinking partner');
  });
});
