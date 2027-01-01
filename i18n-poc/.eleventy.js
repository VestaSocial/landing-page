const path = require("path");
const autoprefixer = require("autoprefixer");
const postcss = require("postcss");
const tailwindcss = require("tailwindcss");

module.exports = function (eleventyConfig) {
  // Tailwind, compiled at build time from src/styles.css to /styles.css so
  // pages don't load it from a third-party CDN (which would hand every
  // visitor's IP address to that CDN). Runs on `eleventy` and `--serve` alike.
  // Autoprefixer adds the vendor prefixes the CDN build added, e.g.
  // -webkit-backdrop-filter for the header blur on older Safari.
  const tailwindConfig = path.join(__dirname, "tailwind.config.js");
  eleventyConfig.addTemplateFormats("css");
  eleventyConfig.addExtension("css", {
    outputFileExtension: "css",
    compile: (inputContent, inputPath) => async () => {
      const result = await postcss([tailwindcss({ config: tailwindConfig }), autoprefixer])
        .process(inputContent, { from: inputPath });
      return result.css;
    },
  });
  eleventyConfig.addWatchTarget(tailwindConfig);

  // Static assets — copied to the output root so absolute paths (/tree.svg,
  // /favicon.svg) resolve the same for every locale (/, /nl/, ...).
  eleventyConfig.addPassthroughCopy({ "src/tree.svg": "tree.svg" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });

  // Domain + crawler files must live in the built output, because an
  // Actions-based Pages deploy serves ONLY the artifact (not the repo root).
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

  // /.well-known/assetlinks.json: the Android App Links proof for
  // social.vesta. /.well-known/apple-app-site-association: the iOS one
  // (webcredentials for password saving, Team ID 6FSS6BMK5S, SPEC-029 §29.12);
  // no file extension, as Apple requires. Kept in src/well-known (no leading dot) so nothing skips it,
  // and published at /.well-known/. The deploy workflow must upload hidden
  // files (include-hidden-files), or this folder never reaches GitHub Pages.
  eleventyConfig.addPassthroughCopy({ "src/well-known": ".well-known" });

  // Give every Markdown heading an id, so in-page links such as the privacy
  // policy's "#how-vesta-uses-ai" resolve. "Google Calendar (optional)" →
  // "google-calendar-optional". Repeats on one page get "-2", "-3", ...
  eleventyConfig.amendLibrary("md", (md) => {
    md.core.ruler.push("heading_ids", (state) => {
      const used = new Set();
      state.tokens.forEach((token, i) => {
        if (token.type !== "heading_open" || token.attrGet("id")) return;
        const text = state.tokens[i + 1].children
          .filter((t) => t.type === "text" || t.type === "code_inline")
          .map((t) => t.content)
          .join("");
        const base = text
          .toLowerCase()
          .normalize("NFKD")
          .replace(/[̀-ͯ]/g, "")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") || "section";
        let id = base;
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        token.attrSet("id", id);
      });
    });
  });

  return {
    dir: { input: "src", output: "_site", data: "_data" },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
};
