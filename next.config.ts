import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* Security headers for every page */
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    // Stops other sites showing this site inside a frame (clickjacking)
                    { key: "X-Frame-Options", value: "DENY" },
                    // Stops browsers guessing file types
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    // Shares only the domain (not full URLs) with other sites
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    // The site never needs camera, microphone or location
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=()",
                    },
                    // Browsers always use the secure https version of the site
                    {
                        key: "Strict-Transport-Security",
                        value: "max-age=63072000; includeSubDomains",
                    },
                ],
            },
        ];
    },

    /* Send old Google results for removed services to live pages */
    async redirects() {
        return [
            {
                source: "/services/ai-automation",
                destination: "/#services",
                permanent: true,
            },
            {
                source: "/services/dedicated-teams",
                destination: "/services/customer-support",
                permanent: true,
            },
            {
                source: "/services/technical-support",
                destination: "/services/customer-support",
                permanent: true,
            },

            /* Old footer links that used to 404 */
            {
                source: "/services/business-operations-support",
                destination: "/services/business-operations",
                permanent: true,
            },
            {
                source: "/services/digital-marketing-support",
                destination: "/services/digital-marketing",
                permanent: true,
            },
        ];
    },
};

export default nextConfig;