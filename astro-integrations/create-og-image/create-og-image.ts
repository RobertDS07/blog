import type { AstroIntegration } from "astro";
import * as fs from "fs/promises";
import puppeteer from "puppeteer";

const SITE_NAME_SUFFIX = / · Robert Damaceno$/;

const getPageTitle = async (path: string) => {
  const currentPageHtml = await fs.readFile(path, "utf-8");
  const pageTitleMatch = currentPageHtml.match(/(?<=<title>).+?(?=<\/title>)/);
  const pageTitle = pageTitleMatch?.[0] ?? "";

  return pageTitle.replace(SITE_NAME_SUFFIX, "");
};

const getTemplateStylesheetPath = (templatePageHtml: string) => {
  const templateStylesheetPathArray = templatePageHtml.match(
    /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/,
  );
  const templateStylesheetPath = templateStylesheetPathArray
    ? templateStylesheetPathArray[1]
    : "";
  return templateStylesheetPath;
};

const fillTemplate = (template: string, title: string) => {
  const templateClone = String(template);
  const filledTemplate = templateClone.replace("@title", title);
  return filledTemplate;
};

const getOgImageName = (routePath: string) => {
  const ogImageNameArray = routePath.match(/dist\/(.+?)\/index\.html/);
  const ogImageName = ogImageNameArray
    ? ogImageNameArray[1].replace(/\//g, "-")
    : "index";
  return ogImageName;
};

const createDirectoryToOgs = async (imagesBasePath: string) => {
  const directoryToOgs = `${imagesBasePath}og/`;

  await fs.mkdir(directoryToOgs);

  return directoryToOgs;
};

const createOgImage = (): AstroIntegration => ({
  name: "create-og-image",
  hooks: {
    "astro:build:done": async ({ dir, routes }) => {
      const buildPath = dir.pathname;
      const OG_TEMPLATE_PATH = `${buildPath}og/index.html`;
      const IMAGES_BASE_PATH = `${buildPath}images/`;

      const templatePageHtml = await fs.readFile(OG_TEMPLATE_PATH, "utf-8");
      const templateStylesheetPath = `${buildPath}${getTemplateStylesheetPath(
        templatePageHtml,
      )}`;

      const browser = await puppeteer.launch({
        headless: "new",
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
      });

      const pathToSaveOgImages = await createDirectoryToOgs(IMAGES_BASE_PATH);

      const internalPagePaths = routes
        .flatMap((pageData) =>
          Array.isArray(pageData.distURL)
            ? pageData.distURL
            : [pageData.distURL as URL | undefined],
        )
        .map((distURL) => distURL?.pathname)
        .filter((pathname): pathname is string =>
          Boolean(pathname?.endsWith(".html")),
        );

      for (const internalPagePath of internalPagePaths) {
        const pageTitle = await getPageTitle(internalPagePath);
        const filledTemplate = fillTemplate(templatePageHtml, pageTitle);

        const ogImageName = getOgImageName(internalPagePath);

        const page = await browser.newPage();
        await page.setViewport({
          width: 1260,
          height: 630,
        });
        await page.setContent(filledTemplate);
        await page.addStyleTag({ path: templateStylesheetPath });
        await page.waitForNetworkIdle();
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({
          path: `${pathToSaveOgImages}${ogImageName}.png`,
          encoding: "binary",
        });
        await page.close();
      }

      await browser.close();
    },
  },
});

export default createOgImage;
