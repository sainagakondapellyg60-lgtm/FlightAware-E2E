import { test, expect } from '../../fixtures/pageFixtures';
import { logger } from 'utility';


test.describe('Search Flights', () => {
    test.beforeEach(async ({ page, baseURL }) => {
        await page.goto(baseURL!);

    })

    test('@smoke @ui Search the flights between two airports', async ({ findFlight, flightawareHomepage }) => {
        await findFlight.navigateToFindFlightDashboard();
        await findFlight.enterOrigin('VOHS');
        await findFlight.enterDestination('VOBL');
        await findFlight.clickFindFlights();
        const header = await findFlight.verifyHeader();
        console.log(header.length);
        // Add assertions here to verify the search results
        await expect(header.length).toBeGreaterThan(8); // Placeholder assertion
    });

});
