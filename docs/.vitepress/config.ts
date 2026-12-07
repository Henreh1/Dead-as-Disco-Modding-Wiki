import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "en-GB",
  title: "Dead as Disco Modding Wiki",
  description: "Community guides and resources for Dead as Disco modding.",

  // GitHub Pages puts the wiki under the repository name.
  // We'll need to change this if we ever get our own domain.
  base: "/Dead-as-Disco-Modding-Wiki/",

  themeConfig: {
    // Save people from having to trawl through the entire wiki.
    search: {
      provider: "local",
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/Henreh1/Dead-as-Disco-Modding-Wiki",
      },
    ],
  },
});
