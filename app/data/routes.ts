/** Contact page with demo request form */
export const CONTACT_PAGE_HREF = "/contact-us";

/** ID of the demo request form section */
export const CONTACT_FORM_ID = "contact-form";

/** In-page anchor for the demo form */
export const CONTACT_FORM_ANCHOR = `#${CONTACT_FORM_ID}`;

/** Mobile app store listings */
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.trizip_app.ewb";
export const APP_STORE_URL =
  "https://apps.apple.com/us/app/sharkship-ewaybill/id6748875119";

/** Mobile app privacy policy (Section II of the privacy policy page) */
export const MOBILE_APP_PRIVACY_HREF = "/privacy-policy#mobile-app-privacy-policy";

/** Full URL for demo CTAs from other pages */
export const BOOK_DEMO_HREF = `${CONTACT_PAGE_HREF}${CONTACT_FORM_ANCHOR}`;

export function scrollToContactForm(behavior: ScrollBehavior = "smooth") {
  const el = document.getElementById(CONTACT_FORM_ID);
  if (!el) return false;
  el.scrollIntoView({ behavior, block: "start" });
  window.history.replaceState(null, "", CONTACT_FORM_ANCHOR);
  return true;
}
