import type { MetadataRoute } from "next";

/* ==================================
   ROBOTS.TXT
   Served at https://www.rimaxtech.com/robots.txt
================================== */

const SITE_URL = "https://www.rimaxtech.com";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/"],
            },
        ],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}