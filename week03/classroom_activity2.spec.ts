import test from "@playwright/test";

test("Test ", async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main");
    await page.locator("//form[@id='login']//input[@id= 'username']").fill("Demosalesmanager");
    await page.locator("#password").fill("crmsfa");
    await page.getByRole("button", {name: "Login"}).click();

    await page.getByRole("link", {name: "CRM/SFA"}).click();
    await page.locator("//a[text()='Leads']").click();

    await page.locator("//a[text()='Create Lead']").click();

    await page.locator("//input[@id='createLeadForm_companyName']").fill("Test leaf");
    await page.locator("//input[@id='createLeadForm_firstName']").fill("Claiden");
    await page.locator("//input[@id='createLeadForm_lastName']").fill("K B");
    await page.getByRole("button", {name: "Create Lead"}).click();

})