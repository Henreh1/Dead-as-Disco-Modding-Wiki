import { onContentUpdated, type Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import "./style.css";

function enlargeImage(image: HTMLImageElement) {
  const viewer = document.createElement("dialog");
  viewer.className = "image-viewer";
  viewer.setAttribute("aria-label", image.alt || "Enlarged image");

  const preview = new Image();
  preview.src = image.currentSrc || image.src;
  preview.alt = image.alt;

  const original = document.createElement("a");
  original.href = preview.src;
  original.target = "_blank";
  original.rel = "noopener";
  original.textContent = "Open full size";

  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close";
  close.autofocus = true;

  viewer.append(original, close, preview);
  viewer.onclick = (event) => {
    if (event.target !== original) viewer.close();
  };
  viewer.onclose = () => viewer.remove();

  document.body.append(viewer);
  viewer.showModal();
}

export default {
  extends: DefaultTheme,

  setup() {
    // VitePress can change pages without reloading the browser.
    onContentUpdated(() => {
      // Leave linked images and images we've already wrapped alone.
      const images = document.querySelectorAll<HTMLImageElement>(".vp-doc p > img:only-child");

      for (const image of images) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "enlarge-image";
        button.setAttribute("aria-label", `Enlarge ${image.alt || "image"}`);
        button.setAttribute("aria-haspopup", "dialog");
        button.onclick = () => enlargeImage(image);

        image.replaceWith(button);
        button.append(image);
      }
    });
  },
} satisfies Theme;
