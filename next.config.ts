import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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