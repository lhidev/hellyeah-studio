/* Hell Yeah Studio — wiring.
   Leave a string empty until the real service exists.
   The page never invents a destination.

   formEndpoint   POST url for the test-shot form.
                  Any form backend (Formspree, Basin, your own).
                  Not MailerLite. Fields: name, email, brand, product_url.
   stripe.drop    Stripe Payment Link for The Drop.
   stripe.run     Stripe Payment Link for The Run.
   stripe.season  Stripe Payment Link for The Season.
                  Prices themselves live in src/prices.json.

   Hero film paths live on the hero <video> in src/page.html. */
window.HY = {
  formEndpoint: "",
  stripe: {
    drop: "",
    run: "",
    season: ""
  }
};
