/* ==================================
   HOME HERO - EXAMPLE SUPPORT CHAT
   Shows what RiMax does in one glance:
   a customer question answered and resolved.
   (Clearly labelled as an example.)
================================== */

export default function HeroChatCard() {
    return (
        <div className="relative mx-auto mb-10 w-full max-w-lg">

            {/* soft glow behind the card */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-8 h-64 w-64 rounded-full bg-sky-300/30 blur-3xl"
            />

            {/* chat window */}
            <div className="relative overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-[0_30px_60px_-20px_rgba(15,23,42,0.25)]">

                {/* header */}
                <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-5 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-sm font-extrabold text-white">
                            YB
                        </div>
                        <div>
                            <p className="text-[15px] font-bold text-gray-900">Your Brand · Support</p>
                            <p className="text-xs text-gray-500">Example conversation</p>
                        </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Online
                    </span>
                </div>

                {/* messages */}
                <div className="flex flex-col gap-3 p-5 text-sm leading-6">
                    <p className="max-w-[78%] self-start rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2.5 text-gray-800">
                        Hi! Where&apos;s my order #4821? 📦
                    </p>
                    <p className="max-w-[82%] self-end rounded-2xl rounded-br-sm bg-blue-700 px-4 py-2.5 text-white">
                        Hi Priya! It shipped yesterday and arrives Thursday. Here&apos;s your tracking link 👇
                    </p>
                    <p className="self-end rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-[13px] font-semibold text-blue-700">
                        🚚 Track order #4821 →
                    </p>
                    <p className="max-w-[78%] self-start rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2.5 text-gray-800">
                        Perfect, thank you! 🙌
                    </p>

                    <div className="mt-1 flex items-center gap-2">
                        <span className="h-px flex-1 bg-gray-200" />
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                            ✓ Resolved in one conversation
                        </span>
                        <span className="h-px flex-1 bg-gray-200" />
                    </div>
                </div>
            </div>

            {/* floating label: brand voice */}
            <div className="absolute -bottom-12 -left-3 flex items-center gap-2.5 rounded-2xl border border-gray-200 bg-white px-3.5 py-2.5 shadow-lg sm:-left-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-50 text-base">✍️</span>
                <div>
                    <p className="text-[13px] font-bold text-gray-900">In your brand&apos;s voice</p>
                    <p className="text-[11px] text-gray-500">Tone &amp; templates you approve</p>
                </div>
            </div>

            {/* floating label: tools */}
            <div className="absolute -right-2 top-16 hidden rounded-2xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs leading-5 text-white shadow-lg sm:block lg:-right-5">
                <p className="font-bold">Works inside</p>
                <p className="text-sky-300">Shopify · Zendesk · Gmail</p>
            </div>
        </div>
    );
}