import type { Metadata } from "next";

/* ==================================
   SHARED PAGE METADATA (SEO)
   Used by the home page and every service page.

   The canonical URL always points to www.rimaxtech.com
   (set by metadataBase in app/layout.tsx), so pages served
   on getrimaxtech.com tell Google that rimaxtech.com is
   the official version.
================================== */

const SITE_NAME = "RiMax Technologies";

type PageSeo = {
    /** Page path, e.g. "/services/live-chat-support" */
    path: string;
    /** Short title; " | RiMax Technologies" is added automatically */
    title: string;
    /** 140-160 characters works best on Google */
    description: string;
};

export function pageMetadata({ path, title, description }: PageSeo): Metadata {
    const fullTitle = `${title} | ${SITE_NAME}`;

    return {
        title,
        description,
        alternates: {
            canonical: path,
        },
        openGraph: {
            title: fullTitle,
            description,
            url: path,
            siteName: SITE_NAME,
            locale: "en_US",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
        },
    };
}

/* ==================================
   SERVICE PAGE TEXT
   One entry per service page. Edit the wording here.
================================== */

export const serviceSeo = {
    liveChatSupport: {
        path: "/services/live-chat-support",
        title: "Live Chat Support",
        description:
            "Outsourced live chat support for e-commerce and D2C brands. RiMax answers enquiries, assists with orders and escalates issues with brand-aligned responses.",
    },
    emailSupport: {
        path: "/services/email-support",
        title: "Email Support",
        description:
            "Professional email support for growing businesses. RiMax manages customer emails, enquiries and follow-ups so your inbox stays organised and responsive.",
    },
    customerSupport: {
        path: "/services/customer-support",
        title: "Customer Support",
        description:
            "Outsourced customer support for product enquiries, order updates, returns and refunds. RiMax helps e-commerce and D2C brands deliver better service.",
    },
    businessOperations: {
        path: "/services/business-operations",
        title: "Business Operations Support",
        description:
            "Business operations support including order coordination, administrative assistance and workflow management, so your team can focus on growth.",
    },
    socialMediaManagement: {
        path: "/services/social-media-management",
        title: "Social Media Management",
        description:
            "Social media management for growing brands: content planning, posting, audience engagement and consistent brand communication by RiMax Technologies.",
    },
    digitalMarketing: {
        path: "/services/digital-marketing",
        title: "Digital Marketing Support",
        description:
            "Digital marketing support covering campaigns, advertising creatives, promotional content and marketing coordination to help your business grow.",
    },
} satisfies Record<string, PageSeo>;