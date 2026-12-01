/* Hell Yeah Studio — wiring.
   Leave a string empty until the real service exists.
   The page never invents a destination.

   formEndpoint   POST url for the brand-read form.
                  Any form backend (Formspree, Basin, your own).
                  Not MailerLite. Fields: name, email, brand, product_url.
   stripe.drop      Stripe Payment Link for The Drop.
   stripe.pack      Stripe Payment Link for The Pack.
   stripe.takeover  Stripe Payment Link for The Takeover.
                    Prices themselves live in src/prices.json.

   Hero film paths live on the hero <video> in src/page.html. */
window.HY = {
  formEndpoint: "https://formspree.io/f/mwlodzpg",
  stripe: {
    drop: "",
    pack: "",
    takeover: ""
  }
};
