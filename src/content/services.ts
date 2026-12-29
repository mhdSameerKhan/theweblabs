export type ServiceId = "saas" | "custom" | "mobile" | "web" | "ai" | "cloud";

/** Background colour shared by a service's panel, its demo and its project covers. */
export type Tone = "yellow" | "pine" | "blue" | "sky" | "mist" | "night" | "red" | "leaf";

export const darkTones: Tone[] = ["pine", "blue", "night"];

export type Service = {
  id: ServiceId;
  name: string;
  /** Short name for the portfolio filter. */
  short: string;
  /** One line, used in the menu and on the home page. */
  summary: string;
  /** Used on the services page. */
  detail: string;
  youGet: string[];
  sendUs: string;
  tone: Tone;
};

export const services: Service[] = [
  {
    id: "saas",
    name: "SaaS products",
    short: "SaaS",
    summary: "Subscription software with sign-up, billing, roles and an admin panel.",
    detail:
      "We take a product from a sketch to its first paying customers. Sign-up, billing and permissions go in at the start, because adding them later costs more.",
    youGet: [
      "A clickable prototype to test with real users",
      "Accounts, teams, roles and permissions",
      "Plans, trials, invoices and failed-payment emails",
      "An admin panel for your support team",
    ],
    sendUs: "Who it is for, what they would pay for it, and any sketches you have.",
    tone: "yellow",
  },
  {
    id: "custom",
    name: "Custom software",
    short: "Custom",
    summary: "Internal systems for stock, orders, staff and jobs, built around how you work.",
    detail:
      "For when the spreadsheet gives out. We sit with the people who do the job, build the system around their day, and connect it to the tools you want to keep.",
    youGet: [
      "A map of how the work runs today",
      "The system, with roles and a history of every change",
      "Imports from your spreadsheets and old software",
      "Links to your accounting, email and other tools",
    ],
    sendUs: "The spreadsheet or tool you use now, and a list of who needs access.",
    tone: "pine",
  },
  {
    id: "mobile",
    name: "Mobile apps",
    short: "Mobile",
    summary: "iPhone and Android apps, with the server behind them.",
    detail:
      "One codebase for both phones where that works, and native code where the app needs it. We prepare the store listings and see the app through review.",
    youGet: [
      "Designs for small and large phones",
      "iPhone and Android apps",
      "Push notifications, offline use and payments, if you need them",
      "Store listings, screenshots and submission",
    ],
    sendUs: "The one job the app has to do, and an app you open every day.",
    tone: "blue",
  },
  {
    id: "web",
    name: "Websites",
    short: "Web",
    summary: "Marketing sites and online shops that load fast and are easy to edit.",
    detail:
      "Pages that get the right person to call, book or buy. We design and code them, and you change the words and prices yourself.",
    youGet: [
      "A page plan and wireframes",
      "Designs for phone and desktop",
      "An editor for your pages and products",
      "Page titles, a sitemap, share images and redirects",
    ],
    sendUs: "Your logo, any copy you have, and two or three sites you like.",
    tone: "sky",
  },
  {
    id: "ai",
    name: "AI automation",
    short: "AI",
    summary: "Software that reads, sorts and drafts, with a person approving the result.",
    detail:
      "We look for work your team repeats every day, such as reading invoices or sorting requests. The software does the first pass and shows its source. A person signs it off.",
    youGet: [
      "A test on your own documents before you commit",
      "The tool, inside the software you already use",
      "An approval step and a log of every decision",
      "An estimate of the monthly running cost",
    ],
    sendUs: "Twenty typical documents or messages, with private details removed.",
    tone: "mist",
  },
  {
    id: "cloud",
    name: "Cloud support",
    short: "Cloud",
    summary: "Hosting, releases, monitoring and fixes after launch.",
    detail:
      "For software we built and software we did not. We keep it patched, watch for errors, and release changes without taking it down.",
    youGet: [
      "Hosting set up in your own account",
      "Automatic tests and releases",
      "Backups, and a restore that has been tried",
      "Monitoring, fixes and small changes",
    ],
    sendUs: "Access to your hosting, domain and code, or the name of whoever has it.",
    tone: "night",
  },
];

export function getService(id: ServiceId) {
  return services.find((service) => service.id === id) ?? services[0];
}
