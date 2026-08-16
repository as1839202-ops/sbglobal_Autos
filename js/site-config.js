var e = {
  businessName: `SB Global Autos Ltd.`,
  brandName: `SB Global Autos`,
  tagline: `Driven by Trust`,
  description: `SB Global Autos sources, inspects, and sells brand new, foreign used, and Nigerian used vehicles across Abuja and nationwide, with full disclosure on every car we sell.`,
  address: {
    line1: `No. 17 Costantine Street, Fabdal Plaza`,
    line2: `Wuse Zone 4, Abuja`,
    full: `No. 17 Costantine Street, Fabdal Plaza, Wuse Zone 4, Abuja`
  },
  phone: `09032920295`,
  phoneHref: `tel:+2349032920295`,
  email: `Sbglobalautosltd@gmail.com`,
  businessHours: `Monday to Saturday, 8am to 6pm`,
  whatsapp: {
    number: `2349032920295`,
    message: `Hi, I'm interested in a vehicle on your website. Could you help me with more information?`,
    get href() {
      return `https://wa.me/${this.number}?text=${encodeURIComponent(this.message)}`
    }
  },
  social: {
    instagram: `https://instagram.com/sbglobalautos`,
    facebook: `https://facebook.com/sbglobalautos`
  },
  nav: [{
    label: `Home`,
    href: `/`
  }, {
    label: `Inventory`,
    href: `/inventory`
  }, {
    label: `Vehicle Request`,
    href: `/vehicle-request`
  }, {
    label: `About Us`,
    href: `/about`
  }, {
    label: `Services`,
    href: `/services`
  }, {
    label: `Contact`,
    href: `/contact`
  }],
  footerLinks: {
    explore: [{
      label: `Home`,
      href: `/`
    }, {
      label: `Inventory`,
      href: `/inventory`
    }, {
      label: `Vehicle Request`,
      href: `/vehicle-request`
    }, {
      label: `About Us`,
      href: `/about`
    }, {
      label: `Services`,
      href: `/services`
    }, {
      label: `Why Choose Us`,
      href: `/why-choose-us`
    }, {
      label: `Testimonials`,
      href: `/testimonials`
    }, {
      label: `FAQs`,
      href: `/faqs`
    }, {
      label: `Contact Us`,
      href: `/contact`
    }],
    legal: [{
      label: `Privacy Policy`,
      href: `/privacy-policy`
    }, {
      label: `Terms and Conditions`,
      href: `/terms`
    }]
  }
};
export {
  e as t
};