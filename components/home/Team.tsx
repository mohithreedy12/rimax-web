import Image from "next/image";
import { UserRound } from "lucide-react";

/* ==================================
   OUR TEAM (About page, right after "What Drives Us")
   Big portrait photos in a staggered row, with the name on
   the left and the role on the right underneath each photo.

   HOW TO ADD A PERSON'S PHOTO
   1. Put the photo in  public/team/  e.g. public/team/hr-head.jpg
      (portrait / upright, at least 800 x 1000 px,
       same plain background and lighting for everyone)
   2. Type the path in "photo" below, e.g. photo: "/team/hr-head.jpg"
   3. Type the person's full name in "name"
   Until a photo is added, a neat placeholder shows instead.
================================== */

type Member = {
    name: string;
    role: string;
    photo?: string;
};

const team: Member[] = [
    {
        name: "Sree Dhathri",
        role: "Human Resources - Head",
        photo: "/team/hr-head.jpg"
    },
    {
        name: "Mani Manasa",
        role: "Business Development - Head",
        photo: "/team/bd-head.jpg"
    },
    {
        name: "Harsha Vardhan",
        role: "Operations - Director",
        photo: "/team/operations-director.jpg"
    },
];

/* Each card sits on layer z-35, above the faint background logo (z-30),
   so the faces always stay clear. */

/* Staggered heights like a magazine layout (desktop only):
   1st highest, 2nd lowest, 3rd in between */
const offsets = ["md:mt-0", "md:mt-16", "md:mt-8"];

export default function Team() {
    return (
        <section id="team" className="scroll-mt-24 bg-white px-6 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl">

                <div className="mb-12 max-w-2xl">
                    <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-blue-700">
                        Our team
                    </p>
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        The people behind RiMax
                    </h2>
                </div>

                <ul className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
                    {team.map((member, index) => (
                        <li key={member.role} className={`relative z-[35] ${offsets[index % offsets.length]}`}>
                            {/* whole card lifts up when the mouse is over it */}
                            <div className="group transition duration-300 ease-out hover:-translate-y-2">

                                {/* Photo, or a placeholder until one is added */}
                                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-gradient-to-br from-blue-900 to-slate-900 shadow-sm transition duration-300 group-hover:shadow-[0_24px_50px_-18px_rgba(15,23,42,0.45)]">
                                    {member.photo ? (
                                        <Image
                                            src={member.photo}
                                            alt={member.name ? `${member.name}, ${member.role}` : member.role}
                                            fill
                                            sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                                            className="object-cover object-[center_20%] transition duration-700 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center">
                                            <UserRound size={84} strokeWidth={1.1} className="text-blue-300/50 transition duration-500 group-hover:scale-110" aria-hidden="true" />
                                        </div>
                                    )}
                                </div>

                                {/* Name on the left, role on the right */}
                                <div className="mt-3 flex items-baseline justify-between gap-3">
                                    {/* until a name is typed in, only the role shows */}
                                    {member.name && (
                                        <h3 className="text-[15px] font-semibold text-gray-900">
                                            {member.name}
                                        </h3>
                                    )}
                                    <p className="text-right text-sm text-gray-500 transition group-hover:text-blue-700">
                                        {member.role}
                                    </p>
                                </div>
                            </div>

                        </li>
                    ))}
                </ul>

            </div>
        </section>
    );
}