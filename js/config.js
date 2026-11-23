/* Hell Yeah Studio — wiring.
   Leave a string empty until the real service exists.
   The page never invents a destination.

   formEndpoint   POST url (Formspree, Basin, or your own).
                  Fields: name, email, brand, product_url.
   stripe.drop    Stripe Payment Link for The Drop.
   stripe.run     Stripe Payment Link for The Run.
   stripe.season  Stripe Payment Link for The Season.
                  Prices themselves live in src/prices.json.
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
