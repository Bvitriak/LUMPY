import { sitePath } from "../../src/lib/site-path.ts";
import { expect, test } from "@playwright/test";

test("the calculator updates the estimate and completes a local demo enquiry", async ({
  page,
}) => {
  const submissions: string[] = [];
  page.on("request", (request) => {
    const url = decodeURIComponent(request.url());
    if (request.method() !== "GET" || /lumpy_demo|examplevisitor/i.test(url)) {
      submissions.push(url);
    }
  });

  await page.goto(sitePath("/"));
  const estimate = page.getByRole("region", {
    name: "What does lighting design cost?",
  });
  await expect(estimate.getByText("$1,400–$1,950")).toBeVisible();
  await estimate.getByRole("radio", { name: "Private home" }).check();
  await estimate.getByRole("radio", { name: "180+ m²", exact: true }).check();
  await estimate
    .getByRole("radio", { name: "Full scene and keypad automation" })
    .check();
  await expect(estimate.getByText("$3,100–$4,250")).toBeVisible();
  await expect(estimate.getByText("30–39 working days")).toBeVisible();

  const trigger = estimate.getByRole("button", {
    name: "Get an estimate in 48 hours",
  });
  await trigger.click();
  const enquiry = page.getByRole("dialog", {
    name: "Get an estimate in 48 hours",
  });
  await expect(enquiry.getByText("$3,100–$4,250")).toBeVisible();
  await enquiry.getByRole("button", { name: "Send enquiry" }).click();
  await expect(enquiry.getByRole("alert")).toHaveText("Enter your name.");
  await enquiry.getByLabel("Name", { exact: true }).fill("ExampleVisitor");
  await enquiry.getByLabel("Phone or Telegram").fill("invalid");
  await enquiry.getByRole("button", { name: "Send enquiry" }).click();
  await expect(enquiry.getByRole("alert")).toContainText("Telegram username");
  await enquiry.getByRole("button", { name: "Fill with demo details" }).click();
  await expect(enquiry.getByLabel("Phone or Telegram")).toHaveValue(
    "@lumpy_demo",
  );
  await enquiry.getByLabel("Name", { exact: true }).fill("ExampleVisitor");
  await enquiry.getByRole("button", { name: "Send enquiry" }).click();
  await expect(
    page.getByRole("dialog", { name: "Enquiry received" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  expect(submissions).toEqual([]);

  await page.getByRole("button", { name: "Contact the studio" }).click();
  await expect(enquiry.getByText("$3,100–$4,250")).toBeVisible();
  await expect(enquiry.getByLabel("Name", { exact: true })).toBeEmpty();
});

test("lighting tabs support keyboard control and change the illustrated scene", async ({
  page,
}) => {
  await page.goto(sitePath("/"));
  await page.setViewportSize({ width: 1350, height: 940 });
  const sceneImage = page.getByRole("tabpanel").getByRole("img");
  await sceneImage.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      sceneImage.evaluate((image: HTMLImageElement) => image.currentSrc),
    )
    .toMatch(/scene-focus-960\.avif$/);

  const firstScene = page.getByRole("tab", { name: "Focus / work" });
  await firstScene.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Evening / unwind" }),
  ).toBeFocused();
  await expect(
    page.getByRole("tabpanel").getByText("2400 K", { exact: true }),
  ).toBeVisible();
  await page.keyboard.press("End");
  await expect(
    page.getByRole("tab", { name: "Accent / display" }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel").getByRole("img")).toHaveAttribute(
    "src",
    /scene-accent/,
  );
  await page.keyboard.press("Home");
  await expect(firstScene).toBeFocused();
});

test("mobile navigation, case dialogs and answers work", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(sitePath("/"));
  const rail = page.getByRole("navigation", { name: "Section navigation" });
  await expect(rail.getByRole("link")).toHaveCount(4);
  await expect(
    page.getByRole("button", { name: "Sections", exact: true }),
  ).toHaveCount(0);
  for (const link of await rail.getByRole("link").all()) {
    await expect(link).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(link).toHaveCSS("border-top-width", "0px");
    const bounds = await link.boundingBox();
    if (!bounds) throw new Error("Missing mobile navigation target");
    expect(bounds.width).toBeGreaterThanOrEqual(24);
    expect(bounds.height).toBeGreaterThanOrEqual(44);
  }
  const cases = rail.getByRole("link", { name: "Cases", exact: true });
  await cases.click();
  await expect(page).toHaveURL(/#cases$/);
  await expect(cases).toHaveAttribute("aria-current", "location");

  for (const title of [
    "Apartment with a study",
    "A home after dark",
    "Materials studio",
  ]) {
    const trigger = page.getByRole("button", {
      name: `View case study · ${title}`,
    });
    await trigger.click();
    const details = page.getByRole("dialog", { name: title, exact: true });
    await expect(details.getByRole("img")).toBeVisible();
    await details.getByRole("button", { name: "Close" }).click();
    await expect(trigger).toBeFocused();
  }

  await page
    .getByText("How long does a project take?", { exact: true })
    .click();
  await expect(page.getByText(/We prepare an initial estimate/)).toBeVisible();
});

test("short mobile viewports keep section navigation and case content accessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 320 });
  await page.goto(sitePath("/"));
  const rail = page.getByRole("navigation", { name: "Section navigation" });
  const process = rail.getByRole("link", { name: "Process", exact: true });
  await process.focus();
  await expect(process).toBeInViewport({ ratio: 1 });

  const trigger = page.getByRole("button", {
    name: "View case study · Apartment with a study",
  });
  await trigger.click();
  const details = page.getByRole("dialog", { name: "Apartment with a study" });
  await expect(details.getByText("ILLUSTRATIVE CASE STUDY")).toBeInViewport();
  await expect(details).toHaveJSProperty("scrollTop", 0);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});

test("static pages serve strict security headers without browser errors", async ({
  page,
  request,
}) => {
  const browserErrors: string[] = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") browserErrors.push(message.text());
  });
  const response = await page.goto(sitePath("/"));
  const headers = response?.headers() ?? {};
  const policy = headers["content-security-policy"];
  expect(policy).toContain("frame-ancestors 'none'");
  expect(policy).toContain("form-action 'none'");
  expect(policy).toContain("'strict-dynamic'");
  expect(policy).not.toMatch(/unsafe-inline|unsafe-eval/);
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["strict-transport-security"]).toBe("max-age=31536000");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  if (process.env.GITHUB_PAGES === "true") {
    await expect(page.locator("head > :first-child")).toHaveAttribute(
      "charset",
      "utf-8",
    );
    const metaPolicy = page.locator(
      'head > meta[http-equiv="Content-Security-Policy"]:nth-child(2)',
    );
    await expect(metaPolicy).toHaveAttribute("content", /form-action 'none'/);
    await expect(metaPolicy).toHaveAttribute(
      "content",
      /script-src 'strict-dynamic'/,
    );
  }

  const loadedTypefaces = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter(
      (font) => font.family === "Manrope" && font.status === "loaded",
    ).length;
  });
  expect(loadedTypefaces).toBeGreaterThanOrEqual(1);
  await expect
    .poll(() =>
      page
        .locator("main picture img")
        .first()
        .evaluate(
          (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
        ),
    )
    .toBe(true);

  const scriptTags = page.locator("script[src]");
  const scriptCount = await scriptTags.count();
  expect(scriptCount).toBeGreaterThan(0);
  for (const tag of await scriptTags.all()) {
    const digest = await tag.getAttribute("integrity");
    expect(digest).toMatch(/^sha256-/);
    expect(policy).toContain(`'${digest ?? ""}'`);
  }
  const missing = await request.get(sitePath("/missing-page"));
  expect(missing.status()).toBe(404);
  expect(missing.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect((await request.post(sitePath("/"), { data: {} })).status()).toBe(405);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("link[hreflang]")).toHaveCount(0);
  expect((await request.get(sitePath("/ru/"))).status()).toBe(404);
  expect((await request.get(sitePath("/ru"))).status()).toBe(404);
  if (process.env.SITE_URL) {
    const homepage = new URL(sitePath("/"), process.env.SITE_URL).href;
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      homepage,
    );
    const sitemap = await request.get(sitePath("/sitemap.xml"));
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain(`<url><loc>${homepage}</loc></url>`);
    expect((await sitemap.text()).match(/<loc>/g)).toHaveLength(1);
  }
  expect(browserErrors).toEqual([]);
});

test("the landing fits the viewport and the footer wordmark fills its width", async ({
  page,
}) => {
  await page.goto(sitePath("/"));
  await page.evaluate(() => document.fonts.ready);
  const wordmark = page
    .getByRole("contentinfo")
    .getByText("LUMPY", { exact: true });
  for (const width of [320, 360, 390, 720, 768, 1024, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow, `At ${String(width)}px`).toBe(false);
    const ink = await wordmark.evaluate((element) => {
      const style = getComputedStyle(element);
      const context = document.createElement("canvas").getContext("2d");
      if (!context) throw new Error("Missing canvas context");
      context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      context.letterSpacing = style.letterSpacing;
      const metrics = context.measureText(element.textContent);
      const bounds = element.getBoundingClientRect();
      const header = document.querySelector("header > div");
      if (!header) throw new Error("Missing header content");
      const headerStyle = getComputedStyle(header);
      return {
        width: metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight,
        left: bounds.left - metrics.actualBoundingBoxLeft,
        right: bounds.left + metrics.actualBoundingBoxRight,
        margins:
          parseFloat(headerStyle.paddingInlineStart) +
          parseFloat(headerStyle.paddingInlineEnd),
      };
    });
    expect(ink.width).toBeGreaterThanOrEqual((width - ink.margins) * 0.98);
    expect(ink.left).toBeGreaterThanOrEqual(0);
    expect(ink.right).toBeLessThanOrEqual(width);
    const marker = page
      .getByRole("navigation", { name: "Section navigation" })
      .getByRole("link", { name: "Scenes" })
      .locator('[aria-hidden="true"]');
    const markerBounds = await marker.boundingBox();
    if (!markerBounds) throw new Error("Missing section marker");
    expect(ink.right).toBeLessThan(markerBounds.x);
  }
  await expect(wordmark).toHaveCSS("user-select", "none");
});

test("section gaps are compact", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(sitePath("/"));
  const gap = await page.locator("#scenes").evaluate((section) => {
    const end = section.lastElementChild;
    const next = section.nextElementSibling?.firstElementChild;
    if (!end || !next) throw new Error("Missing section content");
    return (
      next.getBoundingClientRect().top - end.getBoundingClientRect().bottom
    );
  });
  expect(gap).toBe(112);
});

test("all selectable text has a legible highlight and images cannot be selected or dragged", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(sitePath("/"));
  const selection = await page
    .getByRole("heading", { level: 1 })
    .evaluate((heading) => {
      const range = document.createRange();
      range.selectNodeContents(heading);
      const selected = window.getSelection();
      selected?.removeAllRanges();
      selected?.addRange(range);
      const style = getComputedStyle(heading, "::selection");
      return {
        text: selected?.toString(),
        background: style.backgroundColor,
        color: style.color,
      };
    });
  expect(selection).toEqual({
    text: "Light reshapes a room faster than any remodel",
    background: "rgba(0, 0, 0, 0)",
    color: "rgb(255, 193, 132)",
  });
  for (const text of [
    page.locator("main h1 + p"),
    page.getByText(
      "Illuminance values are illustrative. We calculate the exact levels for each space.",
    ),
    page.getByRole("link", { name: "Explore scenes" }),
    page.getByText("ARCHITECTURAL LIGHTING STUDIO", { exact: true }),
    page.getByText("© LUMPY · ARCHITECTURAL LIGHTING STUDIO"),
  ]) {
    const colors = await text.evaluate((element) => {
      const style = getComputedStyle(element, "::selection");
      return [style.color, style.backgroundColor];
    });
    expect(colors).toEqual(["rgb(255, 193, 132)", "rgba(0, 0, 0, 0)"]);
  }
  await expect(
    page.getByRole("link", { name: "Estimate your lighting project" }),
  ).toHaveCSS("user-select", "none");
  for (const image of await page.locator("img").all()) {
    await expect(image).toHaveCSS("user-select", "none");
    await expect(image).toHaveAttribute("draggable", "false");
  }
});

test("interactive controls animate and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(sitePath("/"));
  await page.locator("[data-entry-intro]").waitFor({ state: "hidden" });
  const primary = page.getByRole("link", {
    name: "Estimate your lighting project",
  });
  const controls = [
    primary,
    page.getByRole("tab").first(),
    page.locator('input[type="radio"] + span').first(),
    page.locator("summary").first(),
    page.getByRole("button", { name: "Contact the studio" }),
  ];
  for (const control of controls) {
    await expect(control).toHaveCSS("transition-duration", /0\.18s/);
  }
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
  await primary.hover();
  await expect(primary).toHaveCSS("background-color", "rgb(255, 154, 60)");
  await page.mouse.down();
  await expect(primary).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 1)");
  await page.mouse.move(8, 8);
  await page.mouse.up();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  for (const control of controls) {
    const durations = await control.evaluate((element) =>
      getComputedStyle(element).transitionDuration.split(",").map(parseFloat),
    );
    expect(durations.every((duration) => duration === 0)).toBe(true);
  }
});

test("the intro starts on entry with and without reduced motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.addEventListener("animationstart", (event) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.hasAttribute("data-entry-intro")
      ) {
        document.documentElement.dataset.entryIntroStarted = "true";
      }
    });
  });
  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto(sitePath("/"));
    await expect(page.locator("html")).toHaveAttribute(
      "data-entry-intro-started",
      "true",
    );
    await expect(page.locator("[data-entry-intro]")).toBeHidden();
  }
});

test("desktop section markers follow scrolling and the footer stays editorial", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(sitePath("/"));
  await expect(page.getByRole("banner").getByRole("navigation")).toHaveCount(0);

  const rail = page.getByRole("navigation", { name: "Section navigation" });
  const cases = rail.getByRole("link", { name: "Cases" });
  const caption = cases.getByText("Cases");
  await cases.hover();
  await expect(caption).toHaveCSS("opacity", "1");
  const captionBounds = await caption.boundingBox();
  const markerBounds = await cases
    .locator('[aria-hidden="true"]')
    .boundingBox();
  if (!captionBounds || !markerBounds) throw new Error("Missing rail geometry");
  expect(captionBounds.y + captionBounds.height).toBeLessThan(markerBounds.y);
  expect(captionBounds.x + captionBounds.width).toBe(
    markerBounds.x + markerBounds.width,
  );
  await expect(caption).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

  await page.mouse.move(240, 240);
  await expect(caption).toHaveCSS("opacity", "0");
  await page.keyboard.press("Tab");
  await cases.focus();
  await expect(caption).toHaveCSS("opacity", "1");

  await expect(page.locator("html")).toHaveCSS("scrollbar-width", "none");
  await page.mouse.wheel(0, 300);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);

  await cases.click();
  await expect(page).toHaveURL(/#cases$/);
  await expect(cases).toHaveAttribute("aria-current", "location");

  await page.locator("#process").evaluate((section) => {
    section.scrollIntoView();
  });
  await expect(rail.getByRole("link", { name: "Process" })).toHaveAttribute(
    "aria-current",
    "location",
  );

  const footer = page.getByRole("contentinfo");
  await expect(footer.getByText("LUMPY", { exact: true })).toHaveCSS(
    "user-select",
    "none",
  );
  await expect(footer.getByText(/Play intro|Website prototype/)).toHaveCount(0);
});
