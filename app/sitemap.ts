import type { MetadataRoute } from "next";

/* ==================================
   SITEMAP.XML
   Served at https://www.rimaxtech.com/sitemap.xml
   When you add or remove a page, update this list.
================================== */

const SITE_URL = "https://www.rimaxtech.com";

const servicePages = [
    "live-chat-support",
    "email-support",
    "customer-support",
    "business-operations",
    "social-media-management",
    "digital-marketing",
];

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();

    return [
        {
            url: SITE_URL,
            lastModified,
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: `${SITE_URL}/about`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${SITE_URL}/services`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${SITE_URL}/trust-and-security`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.6,
        },
        {
            url: `${SITE_URL}/careers`,
            lastModified,
            changeFrequency: "monthly",
            priority: 0.5,
        },
        {
            url: `${SITE_URL}/contact`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.8,
        },
        ...servicePages.map((slug) => ({
            url: `${SITE_URL}/services/${slug}`,
            lastModified,
            changeFrequency: "monthly" as const,
            priority: 0.8,
        })),
        {
            url: `${SITE_URL}/privacy-policy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${SITE_URL}/terms`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.2,
        },
        {
            url: `${SITE_URL}/cookie-policy`,
            lastModified,
            changeFrequency: "yearly",
            priority: 0.2,
        },
    ];
}