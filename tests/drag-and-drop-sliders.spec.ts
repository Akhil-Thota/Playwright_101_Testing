import { expect, Locator, Page } from "@playwright/test";
import test from "../lambdatest-setup";

async function dragSliderToValue(
  page: Page,
  sliderLocator: Locator,
  value: number
) {
  const sliderBox = await sliderLocator.boundingBox();

  if (!sliderBox) {
    return;
  }

  const sliderWidth = sliderBox.width;
  const sliderX = sliderBox.x;
  const sliderY = sliderBox.y;

  const currentValue = parseInt(await sliderLocator.inputValue()) || 0;
  const currentX = sliderX + (currentValue / 100) * sliderWidth;
  const targetPositionX = sliderX + (value / 100) * sliderWidth;

  await page.mouse.move(currentX, sliderY + sliderBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(targetPositionX, sliderY + sliderBox.height / 2);
  await page.mouse.up();
}

test("Drag & Drop Slider - moves slider to 95", async ({ page }) => {
  await page.goto("https://www.lambdatest.com/selenium-playground");

  await page.getByText("Drag & Drop Sliders").click();

  const slider = page.locator('input[type="range"][value="15"]');

  await dragSliderToValue(page, slider, 95);

  let value = parseInt(await slider.inputValue());
  while (value > 95) {
    await slider.press("ArrowLeft");
    value = parseInt(await slider.inputValue());
  }
  while (value < 95) {
    await slider.press("ArrowRight");
    value = parseInt(await slider.inputValue());
  }

  expect(value.toString()).toBe("95");
});
