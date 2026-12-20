import { expect } from "@playwright/test";
import { test } from "@/base";
import { jenkinsData } from "./testData/mi-data";

test.describe("US_01.001 | Creatе a new item", () => {
    test("TC_01.001.01 | Verify New Item Creation", async ({ page }) => {
        await page.getByRole('link', { name: 'New Item' }).click();
        await page.locator('#name').fill(jenkinsData.itemName);
        await page.locator("//div[@class='hudson_model_FreeStyleProject jenkins-choice-list__item']//label").click();
        await page.locator('#ok-button').click();
        await page.locator('a.app-jenkins-logo').click();

        const itemsLocator = page.locator('#projectstatus .jenkins-table__link');
        const itemNameArr = await itemsLocator.allInnerTexts();


        expect(itemNameArr).toContain(jenkinsData.itemName);
        
    });
});
