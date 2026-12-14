import test from "@playwright/test";

test("Test amazon", async({page})=>{
    await page.goto("https://www.amazon.in/")
    await page.locator("//input[@id='twotabsearchtextbox']").fill("Mobiles")
    await page.locator("//input[@id='nav-search-submit-button']").click()
    await page.locator("(//h2[contains(@class, 'a-size-medium')]/child::span)[1]").click()

})

