/* ==================================
   THE RIMAX PROMISE (About page, right after "Why we started RiMax")
   A calm quote card about the story behind the RiMax name.
   Shown inside components/home/About.tsx on the About page only.
   Change the wording below and it updates on the About page.
================================== */

export default function RiMaxPromise() {
    return (
        <div className="relative mx-auto mb-16 max-w-4xl overflow-hidden rounded-3xl border border-gray-200 bg-white px-6 py-9 shadow-sm sm:px-10">
            {/* Soft blue glow in the middle */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: "radial-gradient(circle, rgba(37,99,235,0.10), transparent 65%)" }}
            />

            <figure className="relative mx-auto max-w-3xl text-center">
                <div
                    aria-hidden="true"
                    className="h-7 font-serif text-[64px] leading-[0.75] text-blue-600"
                >
                    &ldquo;
                </div>

                <p className="mt-3 text-xs font-extrabold uppercase tracking-[4px] text-blue-700">
                    The story behind our name
                </p>

                <blockquote className="mt-3">
                    <p className="text-2xl font-extrabold leading-snug tracking-tight text-gray-900 sm:text-3xl">
                        Some names carry a story.
                        <span className="block text-blue-700">
                            Ours carries a promise.
                        </span>
                    </p>
                </blockquote>

                <div aria-hidden="true" className="mx-auto my-5 h-1 w-12 rounded-full bg-blue-600" />

                <p className="mx-auto max-w-2xl text-base leading-7 text-gray-600">
                    Every great company starts with a reason close to the heart.
                    Ours shows up in how we care for your business, every single day.
                </p>

                <figcaption className="mt-4 text-sm font-bold tracking-wide text-blue-700">
                    The RiMax Promise
                </figcaption>
            </figure>
        </div>
    );
}
