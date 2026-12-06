import { expect, test } from '@playwright/test';

for (const { language, initial, inserted, replaced } of [
  { language: 'Latin', initial: 'abcdef', inserted: 'abxcdef', replaced: 'abydef' },
  { language: 'Persian', initial: 'سلام دنیا', inserted: 'سلxام دنیا', replaced: 'سلyم دنیا' },
]) {
  test(`Textarea keeps the caret when editing controlled ${language} text`, async ({ page }) => {
    await page.goto('/');
    const section = page.locator('#textarea');
    const textarea = section.getByRole('textbox', { name: 'Biography' });
    const model = section.getByText('Biography:', { exact: false });

    await textarea.fill(initial);
    await expect(model).toHaveText(`Biography: ${initial}`);

    await textarea.evaluate((element) => (element as HTMLTextAreaElement).setSelectionRange(2, 2));
    await textarea.press('x');
    await expect(model).toHaveText(`Biography: ${inserted}`);
    await expect(textarea).toHaveValue(inserted);
    await expect(textarea).toHaveJSProperty('selectionStart', 3);
    await expect(textarea).toHaveJSProperty('selectionEnd', 3);

    await textarea.evaluate((element) => (element as HTMLTextAreaElement).setSelectionRange(2, 4));
    await textarea.press('y');
    await expect(model).toHaveText(`Biography: ${replaced}`);
    await expect(textarea).toHaveValue(replaced);
    await expect(textarea).toHaveJSProperty('selectionStart', 3);
    await expect(textarea).toHaveJSProperty('selectionEnd', 3);
  });
}
