import { test, expect } from '@playwright/test';
import { join } from 'path';
import { pathToFileURL } from 'url';

const drillPage = pathToFileURL(join(__dirname, 'index.html')).href;

// The original, unfixed drill test (from commit 8d8b5a4), kept so the "before" count can be
// re-run. It is flaky on purpose: a fixed 500ms wait and a one-shot read of the text.
// It is skipped in normal runs so npm test stays green. To reproduce the before count:
//   DRILL_UNFIXED=1 npx playwright test tests/drill/save-message-unfixed.spec.ts --repeat-each=20 --retries=0
test.skip(!process.env.DRILL_UNFIXED, 'Unfixed drill: run with DRILL_UNFIXED=1 to reproduce the flaky before count');

test('Save shows the Saved message (unfixed: fixed wait)', async ({ page }) => {
  await page.goto(drillPage);
  await page.getByRole('button', { name: 'Save' }).click();

  await page.waitForTimeout(500);
  const message = await page.getByRole('paragraph').textContent();

  expect(message).toBe('Saved');
});
