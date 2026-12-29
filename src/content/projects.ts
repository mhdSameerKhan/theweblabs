import type { ServiceId, Tone } from "./services";

/**
 * SAMPLE PORTFOLIO. None of these projects are real clients. Replace each entry with real
 * work, and delete its `concept: true` line when you do: that line is what shows the
 * "Concept" label on the card and the project page.
 *
 * The sample covers are drawn in components/portfolio/covers.tsx and matched by slug. For a
 * real project, put a screenshot in /public and set `image` instead.
 */
export type Project = {
  slug: string;
  name: string;
  service: ServiceId;
  /** What it is, in a few words. */
  title: string;
  summary: string;
  industry: string;
  platform: string;
  stack: string[];
  brief: string;
  built: { title: string; text: string }[];
  decision: { title: string; text: string };
  tone: Tone;
  /** A screenshot in /public, for example "/work/name.png". Replaces the drawn cover. */
  image?: string;
  concept?: true;
};

export const projects: Project[] = [
  {
    slug: "shiftloom",
    name: "Shiftloom",
    service: "saas",
    title: "Staff rotas for cafés",
    summary: "Build the week's rota, see what it costs, and publish it to everyone's phone.",
    industry: "Hospitality",
    platform: "Web app and phone",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
    brief:
      "A manager with three cafés writes the rota on paper, photographs it and sends it to a group chat. Swaps get lost, and nobody knows the wage bill until payday.",
    built: [
      {
        title: "Fill the gaps by tapping",
        text: "Pick a person and tap an open shift. It stays marked as open until someone has it.",
      },
      {
        title: "Wages as you go",
        text: "The cost of the week updates with every shift, next to the budget the owner set.",
      },
      {
        title: "Swaps between staff",
        text: "Staff offer and accept shifts on their phones. The manager approves with one tap.",
      },
      {
        title: "Plans and billing",
        text: "Each café is a paid place on the plan. Trials, invoices and failed cards are handled inside the product.",
      },
    ],
    decision: {
      title: "Drafts stay private",
      text: "Staff only hear about a rota once it is published. That removed most of the alerts, and the ones left are worth opening.",
    },
    tone: "yellow",
    concept: true,
  },
  {
    slug: "dockfold",
    name: "Dockfold",
    service: "custom",
    title: "Dispatch for a freight warehouse",
    summary: "One screen for what is in the building, which bay it leaves from, and when.",
    industry: "Logistics",
    platform: "Web app and tablets",
    stack: ["React", "Node.js", "PostgreSQL", "Docker"],
    brief:
      "The office keeps stock in a spreadsheet and the floor works from printouts. By ten in the morning the two disagree, and loaders walk back to ask.",
    built: [
      {
        title: "Live bay board",
        text: "Every bay, what is on it, and the next truck due.",
      },
      {
        title: "Loading lists on a tablet",
        text: "Loaders tick off pallets as they go. The office sees each tick as it happens.",
      },
      {
        title: "Works without signal",
        text: "Tablets keep going in the dead spots between racks and catch up when signal returns.",
      },
      {
        title: "Spreadsheet import",
        text: "Old stock sheets load in one go, with a list of the rows that need a second look.",
      },
    ],
    decision: {
      title: "Built for gloves",
      text: "People on the floor wear work gloves. Every action is a full-width row, and there are three screens in total.",
    },
    tone: "pine",
    concept: true,
  },
  {
    slug: "vetlane",
    name: "Vetlane",
    service: "mobile",
    title: "Vet visits and pet records",
    summary: "Book a vet, keep vaccination dates, and get a reminder before they lapse.",
    industry: "Pet care",
    platform: "iPhone and Android",
    stack: ["React Native", "TypeScript", "Node.js", "PostgreSQL"],
    brief:
      "Booking a visit means ringing during opening hours, and the vaccination card is in a drawer somewhere. Clinics lose slots to missed visits.",
    built: [
      {
        title: "Booking in three taps",
        text: "Pet, day, time. The app reads the clinic's own diary, so a slot on screen is a slot you can have.",
      },
      {
        title: "One record per pet",
        text: "Vaccines, weight and notes in one place, ready to show a new clinic.",
      },
      {
        title: "Reminders that open a slot",
        text: "A reminder opens on the next free time, so rebooking takes one tap.",
      },
      {
        title: "A desk view for the clinic",
        text: "Reception sees the same diary on the web and can move a visit by hand.",
      },
    ],
    decision: {
      title: "Sign-up comes last",
      text: "People look at times first and make an account at the final step, when there is a reason to.",
    },
    tone: "blue",
    concept: true,
  },
  {
    slug: "paperlift",
    name: "Paperlift",
    service: "ai",
    title: "Invoice reading for finance teams",
    summary: "Reads supplier invoices, matches them to orders, and asks a person to approve.",
    industry: "Finance",
    platform: "Web app and email",
    stack: ["Python", "FastAPI", "PostgreSQL", "Language model API"],
    brief:
      "Two people type every supplier invoice into the accounts system by hand. Most are routine. The odd ones, where money leaks out, look the same as the rest.",
    built: [
      {
        title: "Reads any layout",
        text: "PDF, scan or photo. Supplier, total, tax and due date come out as fields.",
      },
      {
        title: "Shows its source",
        text: "Click a field and the invoice highlights the spot the number came from.",
      },
      {
        title: "Checks the order",
        text: "Each invoice is compared with its purchase order. Differences go to the top of the list.",
      },
      {
        title: "Hold to approve",
        text: "Paying takes a press and hold, and every approval is logged with a name.",
      },
    ],
    decision: {
      title: "Blank beats wrong",
      text: "When the software is unsure, it leaves the field empty for a person. A gap gets noticed. A wrong number gets paid.",
    },
    tone: "mist",
    concept: true,
  },
  {
    slug: "galewick",
    name: "Galewick",
    service: "web",
    title: "Online shop for a kite maker",
    summary: "A shop where every kite shows the wind it flies in.",
    industry: "Retail",
    platform: "Online shop",
    stack: ["Next.js", "TypeScript", "Shopify"],
    brief:
      "People buy the wrong kite, fly it once in the wrong wind and send it back. The old shop sorted kites by price.",
    built: [
      {
        title: "Shop by wind",
        text: "Enter your town and the shop sorts the kites by this week's forecast.",
      },
      {
        title: "A wind range on every kite",
        text: "Each product page opens with the wind speeds the kite can handle.",
      },
      {
        title: "Short checkout",
        text: "Address and payment sit on one page, with the delivery date above the button.",
      },
      {
        title: "Repairs with prices",
        text: "A list of repair jobs, a price for each, and a label to post the kite in.",
      },
    ],
    decision: {
      title: "Pictured in the air",
      text: "Studio photos hid the size. Every kite is shown flying, with the person holding the line in the frame.",
    },
    tone: "sky",
    concept: true,
  },
  {
    slug: "keyhollow",
    name: "Keyhollow",
    service: "custom",
    title: "Rent and repairs for a property manager",
    summary: "Rent, repairs and leases for every flat, on one drawing of the building.",
    industry: "Property",
    platform: "Web app",
    stack: ["Vue", "Laravel", "MySQL", "AWS"],
    brief:
      "Rent sits in the bank app, repairs in a phone, and leases in a filing cabinet. Checking on one flat means opening all three.",
    built: [
      {
        title: "Building view",
        text: "Each window is a flat. Its colour says let, empty or overdue.",
      },
      {
        title: "Repairs with photos",
        text: "Tenants send a photo, the manager picks a tradesperson, and both see the date.",
      },
      {
        title: "Leases that warn early",
        text: "A lease flags itself two months before it ends, while there is time to act.",
      },
      {
        title: "Rent matching",
        text: "Bank payments are matched to tenants. Only the mismatches need a person.",
      },
    ],
    decision: {
      title: "The building is the menu",
      text: "Managers think in floors and doors, so the home screen is a drawing of the building instead of a table.",
    },
    tone: "red",
    concept: true,
  },
  {
    slug: "loopride",
    name: "Loopride",
    service: "mobile",
    title: "City bike hire",
    summary: "Find a bike, scan it, ride, and lock it at a dock with space.",
    industry: "Transport",
    platform: "iPhone and Android",
    stack: ["Swift", "Kotlin", "Go", "PostgreSQL"],
    brief:
      "Riders reach a full dock at the end of a trip and keep paying while they look for another one.",
    built: [
      {
        title: "Bikes first, then docks",
        text: "Before a ride the map shows free bikes. During a ride it shows free docks.",
      },
      {
        title: "Hold a dock",
        text: "Riders reserve a space from ten minutes away, so the trip has somewhere to end.",
      },
      {
        title: "Scan and go",
        text: "One scan unlocks the bike and starts the trip.",
      },
      {
        title: "A round for the van",
        text: "The crew sees which docks need bikes moved, and the shortest way round them.",
      },
    ],
    decision: {
      title: "The map flips at unlock",
      text: "A rider's question changes the moment the lock opens. The map changes with it, so there is no setting to find.",
    },
    tone: "leaf",
    concept: true,
  },
  {
    slug: "wardlight",
    name: "Wardlight",
    service: "cloud",
    title: "Hospital bed board, moved to the cloud",
    summary: "An ageing bed board on new hosting, checked every night and updated by day.",
    industry: "Healthcare",
    platform: "Web app and wall screens",
    stack: ["AWS", "Terraform", "Docker", "PostgreSQL"],
    brief:
      "The bed board runs on one server under a desk. Every update means a night of downtime, and nobody has tried restoring the backup.",
    built: [
      {
        title: "Two boards, side by side",
        text: "Old and new run on the same live data until every bed agrees.",
      },
      {
        title: "Updates in the daytime",
        text: "Releases go out gradually while the wards keep working.",
      },
      {
        title: "Nightly checks",
        text: "Backups, certificates and a test login run every night. A person gets the result.",
      },
      {
        title: "A restore you can run",
        text: "One script rebuilds the whole system in an empty account, so the backup is known to work.",
      },
    ],
    decision: {
      title: "Move first, improve second",
      text: "Changing the screens and the hosting together would hide which one broke. The screens stay the same until the move is finished.",
    },
    tone: "night",
    concept: true,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
