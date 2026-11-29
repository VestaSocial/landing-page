// Tailwind theme for vesta.social, shared by every page. Compiled at build
// time from src/styles.css to /styles.css (see .eleventy.js), so pages don't
// load Tailwind from a third-party CDN.
module.exports = {
  content: {
    relative: true, // resolve these globs from this file, not the cwd
    files: [
      "./src/**/*.{njk,md,html,js}",
      "./src/_data/**/*.json", // translated strings carry classes too
    ],
  },
  theme: {
    extend: {
      colors: {
        cream:    '#f4efe6',  // hero paper
        paper2:   '#ede6d8',  // alternating sections
        rule:     '#d8cfbe',  // hairlines
        ink:      '#1f1a14',  // near-black warm — headings + dark section bg
        ink2:     '#3a3127',  // softer body text
        muted:    '#8a8175',  // captions, helper text
        accent:   '#7a3a1d',  // deep terracotta
        'accent-light': '#e6a880'  // lighter terracotta for dark section
      },
      fontFamily: {
        serif: ['Newsreader', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans:  ['Newsreader', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif']
      },
      letterSpacing: {
        'editorial-eyebrow': '0.22em',
        'editorial-mono': '0.18em'
      }
    }
  }
};
