import { test as base } from './baseTest';
import { alertsPage, DynamicID, clientSideDelayPage, HomepagePlayground,formFieldsPage, FindFlight,FlightwareHomepage} from 'pageobjects_uiPlayground';

export type PageObjectFixtures = {
    homepage: HomepagePlayground;
    alerts: alertsPage;
    dynamicId: DynamicID;
    clientsidedelay: clientSideDelayPage;
    formfield: formFieldsPage;
    findFlight: FindFlight;
    flightawareHomepage: FlightwareHomepage;
};

export type Pages = PageObjectFixtures;

export const test = base.extend<PageObjectFixtures & { pages: Pages }>({

    homepage: async ({ page, actions }, use) => {
        await use(new HomepagePlayground(page, actions));
    },

    alerts: async ({ page, actions, dialog }, use) => {
        await use(new alertsPage(page, actions, dialog));
    },

    dynamicId: async ({ page, actions }, use) => {
        await use(new DynamicID(page, actions));
    },

    clientsidedelay: async ({ page, actions }, use) => {
        await use(new clientSideDelayPage(page, actions));
    },
    formfield: async ({ page, actions }, use) => {
        await use(new formFieldsPage(page, actions));
    },
        findFlight: async ({ page, actions }, use) => {
        await use(new FindFlight(page, actions));
    },
    flightawareHomepage: async ({ page, actions }, use) => {
        await use(new FlightwareHomepage(page, actions));
    },
    pages: async ({ homepage, alerts, dynamicId, clientsidedelay,formfield, findFlight, flightawareHomepage }, use) => {
        await use({ homepage, alerts, dynamicId, clientsidedelay, formfield, findFlight, flightawareHomepage });
    }
});

export { expect } from './baseTest';
export type { BaseFixtures } from './baseTest';
