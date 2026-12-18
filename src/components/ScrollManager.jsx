import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES = {
  "/": "NextGen Scholars Academy - Empowering Minds, Brightening Futures",
  "/students": "Students | NextGen Scholars Academy",
  "/training": "Job Training | NextGen Scholars Academy",
  "/partners": "Corporate Partners | NextGen Scholars Academy",
  "/get-involved": "Get Involved | NextGen Scholars Academy",
  "/about": "About | NextGen Scholars Academy",
  "/donate": "Donate | NextGen Scholars Academy",
  "/apply": "How to Apply | NextGen Scholars Academy",
};

/**
 * On every navigation: scroll to the top (or to #hash), update the document
 * title, and move focus to the main content so screen-reader users hear the
 * new page.
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] || "Page not found | NextGen Scholars Academy";
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      // Wait a frame so the target section has rendered.
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ block: "start" });
          return;
        }
        window.scrollTo(0, 0);
      });
      return;
    }
    window.scrollTo(0, 0);
    const main = document.getElementById("main-content");
    main?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return null;
}
