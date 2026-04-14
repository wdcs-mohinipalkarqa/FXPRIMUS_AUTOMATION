import { test, expect } from "@playwright/test";

test("Comparing google title", async({page}) => {
     await page.goto("https://www.google.com/"); //open url
     let fetchedTitle = await page.title(); 
     let expectedTitle = "Google";
     expect(fetchedTitle).toBe(expectedTitle); //assertion
});

test("navigation TC", async({page}) => {
      await page.goto("https://workspace.google.com/intl/en-us/gmail/"); //open url
      await page.goBack
      await page.waitForTimeout(2000);
      await page.goForward
      await page.waitForTimeout(2000);
      await page.reload
      //assertion
});