export type ServiceId = "marketing" | "shop" | "app" | "care";

export type Service = {
  id: ServiceId;
  name: string;
  /** One line, used in the menu and on the home page. */
  summary: string;
  /** Used on the services page. */
  detail: string;
  youGet: string[];
  sendUs: string;
};

export const services: Service[] = [
  {
    id: "marketing",
    name: "Marketing sites",
    summary: "Pages that say what you do and make it easy to call, book or buy.",
    detail:
      "A handful of pages whose job is to get the right person to contact you. We plan the pages around the questions your customers ask, then design and code them.",
    youGet: [
      "A page plan and wireframes",
      "Designs for phone and desktop",
      "The coded site with your words and pictures in place",
      "Page titles, descriptions, a sitemap and share images",
    ],
    sendUs: "Your logo, any copy you have, and two or three sites you like.",
  },
  {
    id: "shop",
    name: "Online shops",
    summary: "Product pages, cart, checkout and the order emails behind them.",
    detail:
      "We spend most of the time on the product page and the checkout, because that is where people decide or leave. Stock, shipping and payments are set up before launch.",
    youGet: [
      "Product, collection, cart and checkout pages",
      "Payments and shipping rates, set up and tested",
      "Order, dispatch and refund emails",
      "A walkthrough for adding products yourself",
    ],
    sendUs: "Your product list, your photos, and how you ship orders today.",
  },
  {
    id: "app",
    name: "Web apps",
    summary: "Dashboards, booking tools and portals, for when the spreadsheet gives out.",
    detail:
      "Software your team or your customers sign in to. We start with a clickable prototype so the people who will use it can complain about it early.",
    youGet: [
      "A clickable prototype",
      "Sign-in, roles and permissions",
      "The screens, plus the database and API behind them",
      "Written notes so your team can run it",
    ],
    sendUs: "The spreadsheet or tool you use now, and a list of who needs access.",
  },
  {
    id: "care",
    name: "Site care",
    summary: "Updates, backups, fixes and small changes after the site is live.",
    detail:
      "For sites we built and sites we did not. We keep the software current, watch for errors, and make the small edits that never reach the top of your own list.",
    youGet: [
      "Software updates and backups",
      "Uptime and error checks",
      "Fixes and small changes",
      "A monthly note on what changed",
    ],
    sendUs: "Access to your current hosting, domain and code.",
  },
];
