/* ==================================
   FIXED RIMAX WATERMARK (every page)
   A big, very faint RiMax logo that stays still in the
   middle of the screen while the page scrolls over it.
   It sits on top as a transparent layer, so it shows on
   every section, and clicks pass straight through it.
   Navy version in light mode, white version in dark mode.
   To make it stronger or softer, change opacity-[0.06].
   Layer z-30: above normal page content, below the top bar (z-50),
   the phone menu (z-40/50) and the team photos (z-35).
================================== */

export default function FixedWatermark() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 flex select-none items-center justify-center"
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="/logos/rimax-icon.svg"
                alt=""
                className="logo-for-light w-[min(92vw,1000px)] max-w-none opacity-[0.06]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src="/logos/rimax-icon-dark.svg"
                alt=""
                className="logo-for-dark w-[min(92vw,1000px)] max-w-none opacity-[0.05]"
            />
        </div>
    );
}