import { LOADER_KEY, LoaderGuard } from "./LoaderGuard";
import h from "./home.module.css";

/**
 * First-visit loader, "Strike the emotions" (owner's choice, Dec 2026):
 * three trading mistakes are struck through in red, then "Edgecipline." lands
 * in green and the screen lifts away. Pure CSS animation, about 3 seconds.
 *
 * Plays once per browser session. The inline script runs before paint on a
 * full page load and hides the loader (via html[data-noloader]) when it has
 * already played or the visitor prefers reduced motion, so it never flashes.
 * LoaderGuard covers client-side navigation back to the homepage.
 */
const BOOT = `try{var d=document.documentElement;if(sessionStorage.getItem("${LOADER_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.noloader="1"}else{sessionStorage.setItem("${LOADER_KEY}","1")}}catch(e){}`;

export function HomeLoader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      <div className={h.loader} aria-hidden="true">
        <div className={h.loaderList}>
          <span className={h.loaderEm}>Revenge trade.</span>
          <span className={h.loaderEm}>FOMO entry.</span>
          <span className={h.loaderEm}>Moved my stop.</span>
          <span className={h.loaderBrand}>Edgecipline.</span>
        </div>
      </div>
      <LoaderGuard />
    </>
  );
}
