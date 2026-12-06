const { chromium } = require('playwright');

async function addProduct(page, product) {
  const searchUrl = `https://www.ocado.com/search?q=${encodeURIComponent(product)}`;
  console.log(`\nSearching for: ${product}`);
  await page.goto(searchUrl);

  // Wait for results
  await page.waitForTimeout(2000);

  // Find and click first Add button
  // Filter by exact text /^Add$/ to avoid matching "Add to favourites" etc.
  const addBtn = page.locator('button').filter({ hasText: /^Add$/ }).first();
  await addBtn.waitFor({ timeout: 10000 });

  // Log the product title (best-effort)
  try {
    const card = addBtn.locator('xpath=ancestor::*[.//h3 or .//h4][1]');
    const title = await card.locator('h3, h4').first().innerText({ timeout: 2000 });
    console.log(`Adding: ${title}`);
  } catch {
    console.log('Adding first result...');
  }

  await addBtn.click();
  console.log('Added to basket');
  await page.waitForTimeout(500);
}

async function main() {
  const products = process.argv.slice(2);
  if (products.length === 0) {
    console.error('Usage: node ocado-order.js "product 1" "product 2" ...');
    process.exit(1);
  }

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(`https://www.ocado.com/search?q=${encodeURIComponent(products[0])}`);

  // Accept cookies on first load only
  try {
    const cookieBtn = page.locator('button:has-text("Accept")').first();
    await cookieBtn.waitFor({ timeout: 5000 });
    await cookieBtn.click();
    console.log('Accepted cookies');
  } catch {
    // No cookie banner — fine
  }
  await page.waitForTimeout(2000);

  // Add first product (page already loaded)
  const addBtn = page.locator('button').filter({ hasText: /^Add$/ }).first();
  await addBtn.waitFor({ timeout: 10000 });
  try {
    const card = addBtn.locator('xpath=ancestor::*[.//h3 or .//h4][1]');
    const title = await card.locator('h3, h4').first().innerText({ timeout: 2000 });
    console.log(`Adding: ${title}`);
  } catch {
    console.log('Adding first result...');
  }
  await addBtn.click();
  console.log('Added to basket');
  await page.waitForTimeout(500);

  // Add remaining products in the same browser session
  for (const product of products.slice(1)) {
    await addProduct(page, product);
  }

  // Basket persists when user logs in — no need to be logged in to add items
  await page.goto('https://www.ocado.com/basket');
  console.log('\nAll items added. Basket page loaded. Log in to complete your order.');
  console.log('Browser will stay open for 10 minutes.');

  await page.waitForTimeout(10 * 60 * 1000);
  await browser.close();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
