import {
  LayoutDashboard,
  Receipt,
  Users,
  FolderKanban,
  Share2,
  Store,
  Boxes,
  BarChart3,
  Wrench,
  LifeBuoy,
} from "lucide-react";

export const nav = [
  { label: "Product", href: "#product" },
  { label: "Modules", href: "#modules" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const features = [
  {
    title: "Close the full sales cycle",
    body: "From quotes and purchase orders to invoices, credit notes and payments — every state is tracked: draft, unsent, unpaid, partial, overdue, paid.",
    bullets: ["Quotes & offers", "Invoices & credit notes", "Delivery notes & payments"],
  },
  {
    title: "Inventory that matches reality",
    body: "Multi-warehouse stock, receipts, packing lists, internal transfers, adjustments and loss tracking with full history.",
    bullets: ["Multi-warehouse", "Packing & delivery", "Returns & adjustments"],
  },
  {
    title: "Clients, projects & subscriptions",
    body: "One record per client, with recurring contracts, active subscriptions and every project & task rolled up.",
    bullets: ["Contracts & renewals", "Project pipelines", "Task assignments"],
  },
];

export const modules = [
  {
    id: "dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
    title: "Every KPI, one glance",
    body: "Real-time overview of pending invoices, converted targets, running projects, open tasks and lead health — with a live prospects breakdown.",
    bullets: ["Invoices awaiting payment", "Lead vs. lost prospects", "Todos & running projects"],
  },
  {
    id: "commercial",
    icon: Receipt,
    label: "Commercial",
    title: "The full commercial cycle",
    body: "Manage offers, quotes and purchase orders, then invoice, deliver and reconcile — every document flows to the next.",
    bullets: ["Quotes → orders → invoices", "Delivery notes & payments", "Credit notes & catalog"],
  },
  {
    id: "clients",
    icon: Users,
    label: "Clients & Subscriptions",
    title: "One record. Every touchpoint.",
    body: "Client files, recurring subscriptions and contracts consolidated in one place — no more scattered spreadsheets.",
    bullets: ["Unified client files", "Recurring subscriptions", "Contract management"],
  },
  {
    id: "projects",
    icon: FolderKanban,
    label: "Projects & Tasks",
    title: "Ship projects on time",
    body: "Track project progress and coordinate the tasks that get them across the line, assigned to the right people.",
    bullets: ["Project progress", "Task assignments", "Deadlines & milestones"],
  },
  {
    id: "affiliates",
    icon: Share2,
    label: "Affiliates",
    title: "A referral engine built-in",
    body: "A dedicated dashboard for affiliates, groups, referrals, commissions and payouts — with full program settings.",
    bullets: ["Dedicated affiliate dashboard", "Referrals & commissions", "Payouts & settings"],
  },
  {
    id: "omnichannel",
    icon: Store,
    label: "Omnichannel Sales",
    title: "Sell everywhere, reconcile once",
    body: "Orders, sales channels, commercial discounts, POS and a client portal — synchronized through a unified journal.",
    bullets: ["POS & client portal", "Sales channels & discounts", "Journal synchronization"],
  },
  {
    id: "inventory",
    icon: Boxes,
    label: "Inventory",
    title: "Stock, warehouses, movements",
    body: "Items, reception & export slips, packing lists, internal transfers, loss & adjustments, returns and full history.",
    bullets: ["Multi-warehouse", "Packing & transfers", "Returns & history"],
  },
  {
    id: "reports",
    icon: BarChart3,
    label: "Reports",
    title: "Answers, not spreadsheets",
    body: "Analytics on sales, expenses (with side-by-side compare), leads, timesheets and articles/FAQ usage.",
    bullets: ["Sales & expenses vs. compare", "Leads & timesheets", "Article/FAQ analytics"],
  },
  {
    id: "utilities",
    icon: Wrench,
    label: "Utilities",
    title: "Everything you almost forgot",
    body: "Media library, PDF/CSV export, integrated calendar, announcements, goals, activity log, surveys, backups, support pipe and e-invoice export.",
    bullets: ["PDF/CSV & e-invoice export", "Calendar & announcements", "Backups & activity log"],
  },
  {
    id: "support",
    icon: LifeBuoy,
    label: "Support & Leads",
    title: "Turn support into pipeline",
    body: "Manage support tickets and follow leads — including estimate requests — from the same inbox.",
    bullets: ["Support tickets", "Leads & follow-ups", "Estimate requests"],
  },
];

export const metrics = [
  { k: "10+", v: "Integrated modules" },
  { k: "6", v: "Invoice states covered" },
  { k: "1-click", v: "PDF & CSV export" },
  { k: "POS", v: "+ client portal" },
];

export const pricing = [
  {
    name: "Starter",
    price: "199",
    unit: "MAD / mo",
    tag: "For freelancers getting organized",
    features: ["1 user", "Invoicing & quotes", "Clients & projects", "PDF/CSV export", "Email support"],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Growth",
    price: "499",
    unit: "MAD / mo",
    tag: "For SMBs scaling operations",
    features: ["Up to 10 users", "All Starter features", "Inventory & warehouses", "Omnichannel + POS", "Reports & analytics", "Priority support"],
    cta: "Start free",
    highlight: true,
  },
  {
    name: "Scale",
    price: "Custom",
    unit: "",
    tag: "For established teams",
    features: ["Unlimited users", "Affiliates program", "Advanced reports", "Custom integrations", "Dedicated CSM", "SLA & backups"],
    cta: "Book a demo",
    highlight: false,
  },
];

export const faqs = [
  {
    q: "Who is GoCRM built for?",
    a: "SMBs and freelancers who want to run sales, invoicing, inventory, projects and client relationships from a single tool — with a strong fit for the Moroccan and francophone market.",
  },
  {
    q: "Do I need separate tools for CRM, invoicing and stock?",
    a: "No. GoCRM combines classic CRM features with ERP modules (inventory, invoicing, affiliation, omnichannel sales), so you can retire the patchwork.",
  },
  {
    q: "Can I export my data?",
    a: "Yes — one-click PDF and CSV export across the app, plus e-invoice export where required.",
  },
  {
    q: "Do you handle recurring subscriptions and contracts?",
    a: "Yes. The Clients & Subscriptions module manages recurring billing, contracts and renewals natively.",
  },
  {
    q: "Is there a Point of Sale?",
    a: "Yes. The Omnichannel Sales module includes POS, a client portal, sales channels, commercial discounts and journal synchronization.",
  },
  {
    q: "How does the affiliate program work?",
    a: "A dedicated dashboard tracks affiliates, groups, referrals, commissions and payouts, all with configurable program settings.",
  },
];
