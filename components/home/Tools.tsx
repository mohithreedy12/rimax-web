import {
    BarChart3,
    FolderKanban,
    Headphones,
    Megaphone,
    MessagesSquare,
    ShoppingBag,
} from "lucide-react";

/* ==================================
   TOOLS WE WORK IN
   Edit freely: remove any tool your team can't
   actually support yet, and add new ones as you grow.
================================== */

const toolGroups = [
    {
        label: "Helpdesk & CRM",
        icon: Headphones,
        tools: [
            "Zendesk",
            "Freshdesk",
            "Gorgias",
            "Intercom",
            "Help Scout",
            "LiveChat",
            "Tidio",
            "Zoho Desk",
            "HubSpot",
            "Salesforce",
        ],
    },
    {
        label: "E-commerce & Marketplaces",
        icon: ShoppingBag,
        tools: [
            "Shopify",
            "WooCommerce",
            "Magento",
            "BigCommerce",
            "Amazon Seller Central",
            "eBay",
            "Etsy",
        ],
    },
    {
        label: "Communication",
        icon: MessagesSquare,
        tools: [
            "Gmail",
            "Outlook",
            "WhatsApp Business",
            "Slack",
            "Microsoft Teams",
            "Google Meet",
            "Zoom",
        ],
    },
    {
        label: "Social Media & Marketing",
        icon: Megaphone,
        tools: [
            "Meta Business Suite",
            "Instagram",
            "LinkedIn",
            "Google Ads",
            "Mailchimp",
            "Klaviyo",
            "Canva",
            "Buffer",
            "Hootsuite",
        ],
    },
    {
        label: "Productivity & Data",
        icon: FolderKanban,
        tools: [
            "Google Sheets",
            "Google Docs",
            "Google Drive",
            "Microsoft Excel",
            "Notion",
            "Trello",
            "Asana",
            "ClickUp",
            "Airtable",
        ],
    },
    {
        label: "Reporting",
        icon: BarChart3,
        tools: [
            "Google Analytics",
            "Looker Studio",
            "Power BI",
            "Shopify Analytics",
        ],
    },
];

export default function Tools() {
    return (
        <section
            id="tools"
            className="scroll-mt-24 bg-slate-950 px-6 py-16 text-white sm:py-20"
        >
            <div className="mx-auto max-w-7xl">

                {/* HEADER */}

                <div className="max-w-3xl">

                    <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-orange-400">
                        Tools We Work In
                    </p>

                    <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                        We work in the tools{" "}
                        <span className="text-sky-400">you already use</span>
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-300">
                        Our team logs in to your helpdesk, store, inbox and
                        marketing tools, so there&apos;s no new software to buy
                        and nothing to migrate.
                    </p>

                </div>

                {/* TOOL GROUPS */}

                <div className="mt-12 divide-y divide-slate-800 border-y border-slate-800">

                    {toolGroups.map((group) => {
                        const Icon = group.icon;

                        return (
                            <div
                                key={group.label}
                                className="grid gap-4 py-7 md:grid-cols-[260px_1fr] md:gap-8"
                            >

                                <div className="flex items-center gap-3 md:items-start md:pt-2">
                                    <Icon
                                        size={18}
                                        className="shrink-0 text-orange-400"
                                        aria-hidden="true"
                                    />
                                    <h3 className="text-sm font-semibold uppercase tracking-[2.5px] text-slate-400">
                                        {group.label}
                                    </h3>
                                </div>

                                <ul className="flex flex-wrap gap-2.5">
                                    {group.tools.map((tool) => (
                                        <li
                                            key={tool}
                                            className="rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-400 hover:text-white"
                                        >
                                            {tool}
                                        </li>
                                    ))}
                                </ul>

                            </div>
                        );
                    })}

                </div>

                <p className="mt-8 text-sm text-slate-400">
                    Using something not listed? We can usually work with it,
                    just ask us during your free consultation.
                </p>

            </div>
        </section>
    );
}