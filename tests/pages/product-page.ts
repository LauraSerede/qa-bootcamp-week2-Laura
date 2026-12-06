import { type Locator, type Page } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;
  readonly cartIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.quantityInput = page.getByRole('spinbutton', { name: 'Quantity' });
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    // The cart icon only appears in the menu once the cart has something in it.
    this.cartIcon = page.getByRole('menuitem', { name: 'cart' });
  }

  async open(productName: string) {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.page.locator('[data-test="product-name"]', { hasText: productName }).click();
    // Wait for the product page itself, not a fixed time.
    await this.page.getByRole('heading', { name: productName, level: 1 }).waitFor();
  }

  // Opens the first product on the home page that has no out-of-stock badge, so the test
  // doesn't break when the shared demo data changes which products are in stock.
  async openFirstInStock(): Promise<string> {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    const inStockCard = this.page
      .locator('a[href^="/product/"]')
      .filter({ hasNot: this.page.locator('[data-test="out-of-stock"]') })
      .first();
    const productName = ((await inStockCard.locator('[data-test="product-name"]').textContent()) ?? '').trim();
    await inStockCard.click();
    await this.page.getByRole('heading', { name: productName, level: 1 }).waitFor();
    return productName;
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}
