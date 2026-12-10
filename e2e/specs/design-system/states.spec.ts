import { expect, test } from '../../fixtures';

test.describe('design system states', () => {
  test('the primary button at md matches the prototype', async ({ page }) => {
    await page.goto('/design-system');

    const rest = page.locator('[data-case="Button-primary-state-default"] button');
    await rest.scrollIntoViewIfNeeded();
    await expect(rest).toHaveCSS('height', '40px');
    await expect(rest).toHaveCSS('border-radius', '12px');
    await expect(rest).toHaveCSS('background-color', 'rgb(139, 92, 246)');

    await expect(page.locator('[data-case="Button-primary-state-pressed"] button')).toHaveCSS(
      'background-color',
      'rgb(109, 40, 217)',
    );

    const disabled = page.locator('[data-case="Button-primary-state-disabled"] button');
    await expect(disabled).toHaveCSS('background-color', 'rgb(241, 241, 244)');
    await expect(disabled).toHaveCSS('cursor', 'not-allowed');

    const shadow = await page
      .locator('[data-case="Button-primary-state-focus"] button')
      .evaluate((element) => getComputedStyle(element).boxShadow);
    expect(shadow).toContain('rgba(139, 92, 246, 0.2)');
  });

  test('password rules keep the API policy and the prototype look', async ({ page }) => {
    await page.goto('/design-system');

    const empty = page.locator('[data-case="PasswordRules-empty"] [data-slot="password-rules"]');
    await empty.scrollIntoViewIfNeeded();
    await expect(empty).toHaveCSS('max-height', '0px');
    await expect(empty).toHaveCSS('opacity', '0');

    const open = page.locator('[data-case="PasswordRules-open"] [data-slot="password-rules"]');
    await expect(open).toHaveAttribute('data-open', 'true');
    await expect(open.getByText('8+ characters')).toBeVisible();
    await expect(open.getByText('At least one uppercase letter')).toBeVisible();
    await expect(open.getByText('At least one lowercase letter')).toBeVisible();
    await expect(open.getByText('At least one special character')).toBeVisible();
    await expect(open.locator('[data-state="unmet"]').first()).toHaveCSS(
      'color',
      'rgb(107, 107, 118)',
    );
    await expect(open.locator('[data-icon="minus"]').first()).toBeVisible();

    const met = page.locator('[data-case="PasswordRules-met"] [data-state="met"]').first();
    await expect(met).toHaveCSS('color', 'rgb(23, 128, 79)');
    await expect(met.locator('[data-icon="check"]')).toBeVisible();
  });
});
