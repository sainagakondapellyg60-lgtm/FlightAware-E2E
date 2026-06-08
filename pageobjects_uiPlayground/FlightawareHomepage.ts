import { Page, Locator } from '@playwright/test';
import { UIActions, logger } from 'utility';

export class FlightwareHomepage {

    private readonly FlighAwareHomepage: Locator;
    private readonly Products: Locator;
    private readonly Industries: Locator;
    private readonly ADS_B: Locator;
    private readonly FlightTracking: Locator;
    private readonly loginButton: Locator;
    private readonly signUpButton: Locator;
    private readonly searchInput: Locator;


    constructor(private page: Page, private actions: UIActions) {
        this.page = page;
        this.actions = new UIActions(page);
        //Logo and Homepage
        this.FlighAwareHomepage = page.getByRole('img', { name: /Small FlightAware airplane logo/i });
        //Header Navigation
        this.Products = page.locator('summary').filter({ hasText: 'Products' });
        this.Industries = page.locator('summary:has-text("Industries")');
        this.ADS_B = page.locator('summary').filter({ hasText: 'ADS-B' });
        this.FlightTracking = page.locator('summary:has-text("Flight Tracking")');
         // Auth buttons
        this.loginButton = page.getByRole('link', { name: /Login/i });
        this.signUpButton = page.getByRole('link', { name: /Sign Up/i });
        this.searchInput = page.getByTestId('search-input');
    }
    async clickFlighAwareHomepage() {
        await this.actions.click(this.FlighAwareHomepage, 'FlightAware Homepage');
    }
    async clickProducts() {
        await this.actions.click(this.Products, 'Products');
    }
    async clickIndustries() {
        await this.actions.click(this.Industries, 'Industries');
    }
    async clickADS_B() {
        await this.actions.click(this.ADS_B, 'ADS-B');
    }
    async clickFlightTracking() {
        await this.actions.click(this.FlightTracking, 'Flight Tracking');
    }
    async clickLoginButton() {
        await this.actions.click(this.loginButton, 'Login Button');
    }
    async clickSignUpButton() {
        await this.actions.click(this.signUpButton, 'Sign Up Button');
    }
    async isSearchBoxVisible() {
        return await this.actions.waitForVisible(this.searchInput, 'Search Input');
    }
    
} 