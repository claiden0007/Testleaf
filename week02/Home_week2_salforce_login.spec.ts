import test, { expect } from "@playwright/test";

test ("Test saleforce login page", async({page})=>{
  await page.goto("https://login.salesforce.com/?login=1")
  await expect(page.getByRole("textbox",{name: "Username"})).toBeVisible();
  await expect(page.getByRole("button", {name: "Log In"})).toBeVisible();
  await expect(page.getByRole("checkbox", {name: "Remember me"})).toBeVisible();
  await expect(page.getByRole("link", {name: "Forgot Your Password"})).toBeVisible();
  await expect(page.getByRole("link", {name: "Use Custom Domain"})).toBeVisible();

  await page.getByRole("textbox", {name: "Username"}).fill("claiden0007@gmail.com");
  await page.getByRole("checkbox", {name: "Remember me"}).click();
  await page.getByRole("button", {name: "Log In"}).click();

  await expect(page.getByRole("textbox", {name: "Password"})).toBeVisible();
  await page.getByRole("textbox", {name: "Password"}).fill(process.env.SF_PASSWORD);
  await page.getByRole("button", {name: "Log In"}).click();
  
  await expect(page).toHaveURL(/home/);

  await page.getByRole("button", {name: "View profile"}).click();
  await page.getByRole("link", {name: "Log Out"}).click();

  await page.getByRole("textbox", {name: "Username"}).fill("claiden0007@gmail.com");
  await page.getByRole("button", {name: "Log In"}).click();
  await page.getByRole("textbox", {name: "Password"}).fill("Test@1005");
  await page.getByRole("button", {name: "Log In"}).click();

})
