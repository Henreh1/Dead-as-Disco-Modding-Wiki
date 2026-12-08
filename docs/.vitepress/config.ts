import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "en-GB",
  title: "Dead as Disco Modding Wiki",
  description: "Community guides and resources for Dead as Disco modding.",

  head: [["link", { rel: "icon", href: "/favicon.ico" }]],

  themeConfig: {
    logo: "/logo.png",

    // Some of these guides are going to be rather long.
    // Let people jump straight to the bit they're interested in.
    outline: [2, 4],

    nav: [
      { text: "Home", link: "/" },
      { text: "Beginner's Guide", link: "/beginners-guide/" },
      { text: "Contributing", link: "/contributing/" },
    ],

    // We'll add more sections here as the wiki grows.
    sidebar: [
      {
        text: "Getting Started",
        items: [
          { text: "Beginner's Guide", link: "/beginners-guide/" },
          { text: "Types of Mods", link: "/mod-types/" },
        ],
      },
      {
        text: "Community",
        items: [{ text: "Contributing to the Wiki", link: "/contributing/" }],
      },
    ],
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
