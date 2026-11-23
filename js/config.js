/* Hell Yeah Studio — wiring.
   Leave a string empty until the real service exists.
   The page never invents a destination.

   formEndpoint   POST url for the test-shot form.
                  Any form backend (Formspree, Basin, your own).
                  Not MailerLite. Fields: name, email, brand, product_url.
   stripe.drop    Stripe Payment Link for The Drop ($1,800).
   stripe.run     Stripe Payment Link for The Run ($5,000/mo).
   stripe.season  Stripe Payment Link for The Season ($15,000).

   Hero film paths live on the hero <video> in src/page.html. */
window.HY = {
  formEndpoint: "",
  stripe: {
    drop: "",
    run: "",
    season: ""
  }
};
