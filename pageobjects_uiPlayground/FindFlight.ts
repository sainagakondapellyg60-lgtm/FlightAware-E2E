import { Page, Locator } from '@playwright/test';
import { UIActions } from 'utility';

export class FindFlight {

    private readonly originInput: Locator;
    private readonly destinationInput: Locator;
    private readonly findFlightsButton: Locator;
    private readonly swap: Locator;
    private readonly searchButton: Locator;
    private readonly searchInput: Locator;
    private readonly searchByroute: Locator;
    private readonly resultTable: Locator;
    private readonly resultTableHeader: Locator;



    constructor(private page: Page, private actions: UIActions) {
        this.originInput = page.getByPlaceholder('e.g. KJFK or New York')
        this.destinationInput = page.getByPlaceholder('e.g. KLAX or Los Angeles')
        this.findFlightsButton = page.getByPlaceholder('Search for flight, tail, airport, or city');
        this.swap = page.getByRole('button', { name: 'Swap' });
        this.searchButton = page.getByRole('img', { name: 'Submit Search' });//use last() in function
        this.searchInput = page.getByTestId('search-input');
        this.searchByroute = page.getByText('Search by route');
        this.resultTable = page.locator('#Results');
        this.resultTableHeader = page.locator('thead th');

    }

    async navigateToFindFlightDashboard() {
        await this.actions.click(this.searchInput, 'Search Input');
        await this.actions.click(this.searchByroute, 'Search by route');
    }
    async enterOrigin(origin: string) {
        await this.actions.fill(this.originInput, origin, 'Origin Input');
        await this.actions.DownArrow('DownArrow in Origin Input');
    }
    async enterDestination(destination: string) {
        await this.actions.fill(this.destinationInput, destination, 'Destination Input');
        await this.actions.DownArrow('DownArrow in Destination Input');
    }
    async clickFindFlights() {
        await this.actions.click(this.searchButton.last(), 'Search Flights Button');
    }
    async verifyHeader() {
        const header = await this.resultTableHeader.allTextContents();
        for (const val of header) {
            console.log(val.trim());
        }
        return header;
    }
}

