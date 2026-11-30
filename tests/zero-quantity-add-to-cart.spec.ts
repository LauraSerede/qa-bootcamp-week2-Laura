import { test, expect } from '@playwright/test';
import { ProductPage } from './pages/product-page';

test('entering a quantity of 0 reverts to 1 and adds one item to the cart', async ({ page }) => {
  const productPage = new ProductPage(page);

  await productPage.open('Combination Pliers');

  const cartText = await productPage.cartIcon.count() === 0
    ? ''
    : await productPage.cartIcon.innerText();
  const initialCartCount = Number(cartText.match(/\d+/)?.[0] ?? 0);
  const expectedCartCount = initialCartCount + 1;

  // The quantity input clamps 0 to its minimum of 1, so adding it increments the cart by one.
  await productPage.setQuantity(0);
  await productPage.quantityInput.blur();
  await expect(productPage.quantityInput).toHaveValue('1');

  await productPage.addToCart();

  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');
  await expect(productPage.cartIcon).toHaveText(String(expectedCartCount));
});