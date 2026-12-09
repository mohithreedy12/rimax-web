import { ImageResponse } from "next/og";

/* ==================================
   LINK PREVIEW IMAGE
   Shown when rimaxtech.com is shared on WhatsApp,
   LinkedIn, Slack, X, Facebook, etc.
   Next.js picks this file up automatically.
================================== */

export const alt =
    "RiMax Technologies - Customer Support & Business Solutions";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

const services = [
    "Live Chat",
    "Email Support",
    "Customer Support",
    "Business Operations",
    "Social Media",
    "Digital Marketing",
];

export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px 80px",
                    background:
                        "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 55%, #3b82f6 100%)",
                    color: "#ffffff",
                    fontFamily: "sans-serif",
                }}
            >
                {/* TOP - BRAND */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: 28,
                        fontWeight: 700,
                        letterSpacing: 6,
                        color: "#bfdbfe",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            width: 14,
                            height: 14,
                            borderRadius: 7,
                            background: "#f97316",
                            marginRight: 16,
                        }}
                    />
                    RIMAX TECHNOLOGIES
                </div>

                {/* MIDDLE - HEADLINE */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 68,
                            fontWeight: 800,
                            lineHeight: 1.1,
                        }}
                    >
                        Your Operations. Our Expertise.
                    </div>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 68,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            color: "#fdba74",
                        }}
                    >
                        Your Growth.
                    </div>
                    <div
                        style={{
                            display: "flex",
                            marginTop: 24,
                            fontSize: 28,
                            color: "#dbeafe",
                        }}
                    >
                        Customer support, business operations &amp; digital
                        marketing for growing brands.
                    </div>
                </div>

                {/* BOTTOM - SERVICES */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                    {services.map((service) => (
                        <div
                            key={service}
                            style={{
                                display: "flex",
                                padding: "10px 20px",
                                borderRadius: 999,
                                background: "rgba(255, 255, 255, 0.14)",
                                border: "1px solid rgba(255, 255, 255, 0.3)",
                                fontSize: 22,
                            }}
                        >
                            {service}
                        </div>
                    ))}
                </div>
            </div>
        ),
        size
    );
}