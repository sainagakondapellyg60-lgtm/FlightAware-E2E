import { Locator, Page, test } from '@playwright/test';
import { createTestLogger, type TestLogger } from './loggerUtil';
import { TIMEOUTS } from './timeouts';


/* Point to remeber while use waits
Playwright already waits for:
element attached
visible
stable
enabled

Dont use before or for all actions like click, fill,select. 

1.use for assertions like expect(locator).toBeVisible()it might not always wait so use waitfor 
methods to handle assertions alone.
2.use for pageload page.waitForLoadState('domcontentloaded');
3.for flaky UI like button programmed to display text after some 20seconds

*/
export class UIActions {
    constructor(private page: Page,
        private log: TestLogger = createTestLogger()) { }

    async click(locator: Locator, name: string):Promise<void> {
        await test.step(`Click: ${name}`, async () => {
            try {
                this.log.info(`Clicking: ${name}`);
                await locator.click();
            } catch (error: unknown) {
                await this.handleError(error, `Click failed: ${name}`);
            }
            /*     await this.page.screenshot({
                path: `screenshots/${name}.png`
            }); */
        });
    }

    async fill(locator: Locator, value: string, name: string) {
        await test.step(`Fill: ${name}`, async () => {
            try {
                //await locator.clear(); fill already clears the field before filling
                this.log.info(`Filling ${name} with: ${value}`);
                await locator.fill(value);

            } catch (error: any) {
                await this.handleError(error, `Fill failed: ${name}`);
            }
        });

    }

    async check(locator: Locator, name: string) {
        await test.step(`Check: ${name}`, async () => {
            try {
                this.log.info(`Checking: ${name}`);
                await locator.check();

            } catch (error: any) {
                await this.handleError(error, `Check failed: ${name}`);
            }
        });
    }

    async getText(locator: Locator, name: string): Promise<string> {
        return await test.step(`Get Text: ${name}`, async () => {
            try {
                const textContent = await locator.textContent();

                const text =
                    textContent && textContent.trim().length > 0
                        ? textContent.trim()
                        : await locator.inputValue();
                this.log.info(`Text from ${name}: ${text}`);
                return text;


            } catch (error: unknown) {
                await this.handleError(error, `GetText failed: ${name}`);
            }
        });
    }
    /* */

    async waitForVisible(locator: Locator, name: string) {
        await test.step(`Waiting for ${name} to be visible`, async () => {
            try {
                this.log.info(`Waiting for ${name} to be visible`);
                await locator.waitFor({ state: 'visible', timeout: TIMEOUTS.ELEMENT_VISIBLE });
            } catch (error: unknown) {
                await this.handleError(error, `Waiting for failed: ${name}`);
            }
        })
    }
    async downArrow(name: string) {
        await test.step(`Pressing ArrowDown on ${name}`, async () => {
            try {
                this.log.info(`Pressing ArrowDown on ${name}`);
                await this.page.keyboard.press('ArrowDown');
                //await this.page.mouse.dblclick(0,0);
                await this.page.keyboard.press('Enter');
            } catch (error: unknown) {
                await this.handleError(error, `ArrowDown failed: ${name}`);
            }
        });
    }
    /**
     *  Centralized Error Handler
     */
    private async handleError(error: unknown, message: string) {
        const err = error instanceof Error ? error : new Error(String(error));
        this.log.error(`${message} | Error: ${err.message}`);

        //  Attach screenshot to Allure
        await test.info().attach('Failure Screenshot', {
            body: await this.page.screenshot(),
            contentType: 'image/png'
        });

        // Attach error details
        await test.info().attach('Error Details', {
            body: err.stack || err.message,
            contentType: 'text/plain'
        });

        throw error; // VERY IMPORTANT
    }
}
