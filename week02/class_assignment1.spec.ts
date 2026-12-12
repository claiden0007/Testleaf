import test from "@playwright/test";

test ("Test filling by placeholder", async({page})=>{
  await page.goto("https://leafground.com/input.xhtml");

  await page.getByPlaceholder("Babu Manickam").fill("Claiden")

  await page.waitForTimeout(5000);


});

