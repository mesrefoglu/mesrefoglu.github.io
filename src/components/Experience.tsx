import { Fragment } from "react";

type Experience = {
    role: string;
    company: string;
    period: string;
    logo: string;
    bullets: string[];
};
const data: Experience[] = [
    {
        role: "Software Engineer",
        company: "Confido",
        period: "Jul 2026 — Present",
        logo: "/logos/confido.png",
        bullets: [
            "Architected an end-to-end SFTP integration on AWS Transfer Family, automating data ingestion, transformation, and exports.",
            "Built scalable financial data export pipelines across 24 datasets using Snowflake, S3, and Parquet.",
            "Developed AI-powered financial document processing and ingestion, improving classification and data accuracy.",
        ],
    },
    {
        role: "Software Engineer",
        company: "DoorDash",
        period: "Jun 2025 — Mar 2026",
        logo: "/logos/doordash.png",
        bullets: [
            "Worked on migrating the codebases of three large companies into a single monolithic platform.",
            "Architected core data structures for the unified codebase, improving scalability and long-term maintainability.",
            "Cut CI times by 40%, fixing timeout bottlenecks and unblocking engineers across the organization.",
        ],
    },
    {
        role: "Founder/Game Developer",
        company: "Qedized Games",
        period: "Jan 2024 — Present",
        logo: "/logos/qedized.png",
        bullets: [
            "Published an idle game (Spinometry) on Google Play Store with 10k+ downloads.",
            "Currently developing a text-based MMORPG with player-driven economy (Aruvia).",
        ],
    },
    {
        role: "Unity AR & XR Developer",
        company: "Mawari",
        period: "Sept 2024 — Dec 2024",
        logo: "/logos/mawari.png",
        bullets: [
            "Developed cross-platform AR/XR apps using Unity and C#, delivering demos on Quest 3 and Vision Pro.",
            "Implemented GPU compute shaders to boost FPS by 2.5×, vastly improving real-time performance.",
            "Automated end-to-end testing with Bash scripts, cutting QA time by 80% and accelerating releases.",
        ],
    },
    {
        role: "Backend Engineer",
        company: "Faire",
        period: "Jan 2023 — Dec 2023",
        logo: "/logos/faire.png",
        bullets: [
            "Managed backend design for a $0.7M annual impact project, defining services and data flows.",
            "Built core Java/Kotlin services: email compilers, backfills, event processors, jobs, and tasks.",
            "Created 20+ REST API endpoints for frontend integration, utilizing CI/CD pipelines.",
        ],
    },
    {
        role: "Instructional Support Assistant (CS 115)",
        company: "University of Waterloo",
        period: "Sept 2021 — Dec 2021",
        logo: "/logos/uwaterloo.png",
        bullets: [
            "Held 30+ office-hour sessions to answer student questions.",
            "Maintained daily & weekly communication with team and supervisors.",
            "Marked 150+ assignments, providing detailed, constructive feedback.",
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="relative z-10 scroll-mt-20 flex flex-col items-center justify-center pt-10 pb-18 md:pt-18">
            <h2 className="mb-16 text-5xl font-bold tracking-tight">Experience</h2>

            <div className="space-y-12">
                {data.map((item, idx) => (
                    <Fragment key={item.company}>
                        <div
                            className={`flex flex-col items-center gap-6 md:gap-8 ${
                                idx % 2 ? "md:flex-row-reverse" : "md:flex-row"
                            }`}
                        >
                            <article className="flex-1 text-left">
                                <h3 className="text-2xl font-semibold text-white">{item.role}</h3>
                                <p className="mt-0.5 text-lg text-gray-400">
                                    {item.company} • {item.period}
                                </p>

                                <ul className="mt-3 space-y-1 pl-5 text-md text-gray-300">
                                    {item.bullets.map((line, i) => (
                                        <li key={i}>{"• " + line}</li>
                                    ))}
                                </ul>
                            </article>
                            <img
                                src={item.logo}
                                alt={item.company + " logo"}
                                className="order-first h-24 w-24 shrink-0 object-contain md:order-none md:h-40 md:w-40"
                            />
                        </div>
                        {idx !== data.length - 1 && <div className="w-full h-[0.01em] bg-white" />}
                    </Fragment>
                ))}
            </div>
        </section>
    );
}
