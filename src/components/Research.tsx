import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";
import AnimatedHeader from "./UI/AnimatedHeader";

const credentials = [
    {
        name: "AI for Medicine Specialization",
        provider: "DeepLearning.AI · Coursera",
        href: "https://www.coursera.org/account/accomplishments/specialization/KN63SEFTE3AE",
    },
    {
        name: "Python Essentials for MLOps",
        provider: "Duke University · Coursera",
        href: "https://www.coursera.org/account/accomplishments/verify/Z4TYOM9EX06D",
    },
    {
        name: "Artificial Intelligence Fundamentals",
        provider: "IBM SkillsBuild · November 2025",
    },
];

const Research = () => (
    <section id="research" className="bg-black px-5 py-20 text-white sm:px-8 md:px-16 lg:px-24 lg:py-28">
        <AnimatedHeader
            title="Research"
            subTitle="Paper & credentials"
            text="Research that pairs medical imaging with explanations people can inspect."
            textColor="text-white"
            withScrollTrigger={true}
        />

        <article className="mt-12 border-y border-white/15 py-8 sm:py-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45 sm:text-[11px]">
                <span className="rounded-full border border-gold/50 px-3 py-1 text-gold">Accepted · ICICSCI ’26</span>
                <span>Explainable medical imaging</span>
            </div>
            <h3 className="mt-6 max-w-5xl font-serif text-3xl italic leading-tight text-white sm:text-4xl lg:text-5xl">
                LungMultiNet: An Explainable Multi-Pathway Deep Learning Framework for Lung Cancer Analysis
            </h3>
            <p className="mt-5 max-w-4xl text-base font-light leading-relaxed text-white/65 sm:text-lg">
                A multi-pathway framework analysing CT scans, chest radiographs and clinical cohorts, with patient-level validation and Grad-CAM, LIME and SHAP explanations.
            </p>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-white/40 sm:text-[11px]">
                Srujan V N · Dr. Victor Ikechukwu Agughasi · Sunil
            </p>
            <a href="#projects" className="mt-7 inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-white">
                Explore the LungMultiNet project <ArrowUpRight className="size-4" aria-hidden />
            </a>
        </article>

        <div className="mt-12 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    <GraduationCap className="size-4 text-gold" aria-hidden /> Education
                </p>
                <h3 className="mt-4 text-xl font-light text-white sm:text-2xl">B.E. Computer Science & Engineering (Artificial Intelligence)</h3>
                <p className="mt-2 text-sm text-white/55">Visvesvaraya Technological University · Maharaja Institute of Technology Mysore</p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-gold">2022 — July 2026 · CGPA 8.3 / 10 · First Class with Distinction</p>
            </div>

            <div>
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    <BookOpen className="size-4 text-gold" aria-hidden /> Specialized certifications
                </p>
                <ul className="mt-4 divide-y divide-white/10">
                    {credentials.map((credential) => (
                        <li key={credential.name}>
                            {credential.href ? (
                                <a href={credential.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                                    <span>
                                        <span className="block text-sm text-white/85 transition-colors group-hover:text-gold">{credential.name}</span>
                                        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-white/40">{credential.provider}</span>
                                    </span>
                                    <ArrowUpRight className="size-4 shrink-0 text-white/40 transition-colors group-hover:text-gold" aria-hidden />
                                </a>
                            ) : (
                                <div className="py-4">
                                    <span className="block text-sm text-white/85">{credential.name}</span>
                                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-white/40">{credential.provider}</span>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </section>
);

export default Research;
