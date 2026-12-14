/* ==================================
   BIG FAINT RIMAX LOGO (background)
   Put it inside a section that has "relative overflow-hidden",
   and give the section's content "relative z-10".
   Navy version in light mode, white version in dark mode.
================================== */

const size =
    "w-[700px] sm:w-[900px] lg:w-[1100px]";

export default function BrandWatermark() {
    return (
        <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="/logos/rimax-icon.svg"
                alt=""
                aria-hidden="true"
                className={`logo-for-light pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.08] ${size}`}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="/logos/rimax-icon-dark.svg"
                alt=""
                aria-hidden="true"
                className={`logo-for-dark pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 select-none opacity-[0.06] ${size}`}
            />
        </>
    );
}