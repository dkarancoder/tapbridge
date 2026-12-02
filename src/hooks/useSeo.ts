import { useEffect } from "react";

const SITE_NAME = "TapBridge";
const SITE_URL = "https://tapbridge.example";

export const useSeo = (
  title: string,
  description: string,
  path: string = ""
) => {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const [key, val] = attr.split("=");
        el.setAttribute(key, val);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    setMeta('meta[name="description"]', "name=description", description);
    setMeta('meta[property="og:title"]', "property=og:title", fullTitle);
    setMeta(
      'meta[property="og:description"]',
      "property=og:description",
      description
    );
    setMeta('meta[property="og:type"]', "property=og:type", "website");
    setMeta(
      'meta[property="og:url"]',
      "property=og:url",
      `${SITE_URL}${path}`
    );
    setMeta(
      'meta[property="og:image"]',
      "property=og:image",
      `${SITE_URL}/images/hero-collection.jpg`
    );
  }, [title, description, path]);
};