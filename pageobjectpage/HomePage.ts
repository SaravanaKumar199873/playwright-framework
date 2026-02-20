import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly inventoryContainer: Locator;

    constructor(page: Page) {
        this.page = page;
        this.inventoryContainer = page.locator('.inventory_list');
    }

    async validateHomePage() {
        await this.inventoryContainer.waitFor();
    }
}