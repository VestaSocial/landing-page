module.exports = function (eleventyConfig) {
  // Static assets — copied to the output root so absolute paths (/tree.svg,
  // /favicon.svg) resolve the same for every locale (/, /nl/, ...).
  eleventyConfig.addPassthroughCopy({ "src/tree.svg": "tree.svg" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });

  // Domain + crawler files must live in the built output, because an
  // Actions-based Pages deploy serves ONLY the artifact (not the repo root).
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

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
