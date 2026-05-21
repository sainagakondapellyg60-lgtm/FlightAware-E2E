// baseTest.ts
import { test as base } from './testTitle';
import { dialogHandler, createTestLogger, type TestLogger, UIActions } from 'utility';

//re-export
export * from '@playwright/test';

export type BaseFixtures = {
    testTitle: string;
    log: TestLogger;
    actions: UIActions;
    dialog: dialogHandler;
};

export const test = base.extend<BaseFixtures>({

    log: async ({ testTitle }, use) => {
        await use(createTestLogger(testTitle));
    },

    // Inject UIActions (fixture-driven)
    actions: async ({ page, log }, use) => {
        await use(new UIActions(page, log));
    },
    dialog: async ({ page }, use) => {
        await use(new dialogHandler(page));
    },
});
