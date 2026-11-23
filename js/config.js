/* Hell Yeah Studio — wiring.
   Leave a string empty until the real service exists.
   The page never invents a destination.

   formEndpoint   POST url (Formspree, Basin, or your own).
                  Fields: name, email, brand, product_url.
   stripe.drop    Stripe Payment Link for The Drop ($1,800).
   stripe.run     Stripe Payment Link for The Run ($5,000/mo).
   stripe.season  Stripe Payment Link for The Season ($15,000).
   social.*       Full profile URLs. Empty stays unlinked text.

   Media swaps live in src/page.html, next to each asset. */
window.HY = {
  formEndpoint: "",
  stripe: {
    drop: "",
    run: "",
    season: ""
  },
  social: {
    instagram: "",
    tiktok: ""
  }
};
