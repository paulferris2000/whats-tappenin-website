/*
  What's Tappenin'? — site settings
  ------------------------------------------------------------
  This is the only file you need to edit to go live.
  See SETUP.md for step-by-step instructions.
*/
window.WT_CONFIG = {
  // Where form submissions are sent. Leave empty until connected.
  // Formspree example:   "https://formspree.io/f/abcdwxyz"
  // Netlify Forms:       "/"   (only when the site is hosted on Netlify)
  formEndpoint: "https://app.whatstappenin.com/api/enquiry",

  // Where "Book a call" gets free times and books them. Leave empty to hide the call booking.
  bookingEndpoint: "https://app.whatstappenin.com/api/booking",

  // Where the "Sign in" button goes: your customer portal's sign-in page,
  // e.g. "https://app.yourdomain.co.uk/login". Leave empty to hide the button.
  portalUrl: "https://app.whatstappenin.com/login",

  // Your public business email, e.g. "hello@yourdomain.co.uk".
  // UK law requires a business website to show an email address.
  contactEmail: "info@whatstappenin.com",

  // Optional phone number, e.g. "028 9000 0000". Leave empty to hide.
  phone: "",

  // Full profile URLs. Empty ones are hidden.
  social: {
    instagram: "https://www.instagram.com/whats.tappenin/",
    facebook: "",
    tiktok: "",
    linkedin: "https://www.linkedin.com/company/147022502/",
    x: ""
  },

  /* ---------------- LEGAL DETAILS (required by law) ----------------
     Shown in the website footer, the privacy policy and the terms.
     Fill in the section that matches how your business is set up.   */
  legal: {
    // "sole_trader", "partnership" or "limited_company"
    businessType: "sole_trader",

    // SOLE TRADER / PARTNERSHIP: your own full name(s), e.g. "Jane Smith"
    ownerName: "",

    // LIMITED COMPANY: full registered name incl. "Ltd", and Companies House number
    companyName: "",       // e.g. "Tappenin Ltd"
    companyNumber: "",     // Northern Ireland companies start "NI", e.g. "NI712345"

    // Geographic business address (a PO Box isn't enough).
    // Limited companies: use the registered office address.
    address: "Belfast, UK",           // e.g. "Unit 1, Example Street, Belfast, BT1 1AA"

    // Only if VAT registered, e.g. "GB123456789"
    vatNumber: "",

    // ICO data protection fee registration number, e.g. "ZB123456"
    icoNumber: "",

    // Services that process form data for you (shown in the privacy policy)
    formProvider: "Render Services, Inc., our hosting provider (servers in Frankfurt, Germany)",
    marketingProvider: "",                       // e.g. "MailerLite (EU)" – leave empty if none

    // Date you last updated the privacy policy and terms, e.g. "1 December 2026"
    policyDate: "28 November 2026"
  }
};
