// Where the "Book Now" buttons go: the booking start page (New / Returning customer).
// PUBLIC_URL is empty on the live site and "." in the offline preview, so the same code works in both.
export const BOOK_URL = `${process.env.PUBLIC_URL || ''}/boarding.html`;

/* ---------- Google Reviews (see the setup guide) ----------
   GOOGLE_REVIEWS_API   : the web-app URL of the small Apps Script "reviews proxy" (it keeps your Google API key secret).
                          Leave empty and the Google Reviews section stays hidden.
   GOOGLE_READ_REVIEWS_URL : OPTIONAL. Link for "Read All Google Reviews". If empty, the link Google itself returns for your listing is used.
   GOOGLE_WRITE_REVIEW_URL : Your OFFICIAL "ask for reviews" link copied from your Google Business Profile
                          (Business Profile > Get more reviews > Share review form). If empty, the "Write a Google Review" button is hidden. */
export const GOOGLE_REVIEWS_API = 'https://script.google.com/macros/s/AKfycbwFwFsBTrlSREwLclRs5iiaOMQTgHk0s9g7yuyKwgJyk4dtY7S5pKEkTMcPnKz0k3iT/exec';
export const GOOGLE_READ_REVIEWS_URL = '';
export const GOOGLE_WRITE_REVIEW_URL = 'https://g.page/r/CZAKlO24ft1LEBM/review';
