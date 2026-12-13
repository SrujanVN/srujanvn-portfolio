import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "../../content/projects";
import { gsap, useGSAP } from "../../lib/motion";
import { grainLayer } from "../../lib/grain";

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])';
const pad = (n: number) => String(n).padStart(2, "0");

const linkLabel = (href: string) => {
    if (href.includes("github.com")) return "View the code";
    if (href.includes("notion.so")) return "Open project notes";
    if (href.includes("youtu")) return "Watch the demo";
    if (href.includes("netlify.app") || href.includes("vercel.app")) return "Open live demo";
    return "Open project link";
};

/** A clickable, explicitly illustrative project workflow preview. */
const ProjectPreview = ({ project }: { project: Project }) => {
    const [active, setActive] = useState(0);
    const steps = [
        { title: "Input", detail: `Selected focus: ${project.category}.` },
        { title: "Analysis", detail: project.caseFile.approach },
        { title: "Explanation", detail: project.caseFile.outcome },
        { title: "Project link", detail: "This is an illustrative portfolio preview, not the running project or a live AI prediction. Use the links below to open the repository or live app." },
    ];

    return (
        <div className="flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#11110f] p-5 sm:p-7">
            <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold">Portfolio concept preview</p>
                <h3 className="mt-3 font-serif text-2xl italic text-white sm:text-3xl">{project.name}</h3>
                <div aria-hidden className="my-7 flex h-24 items-center gap-2 overflow-hidden border-y border-white/10">
                    {Array.from({ length: 36 }, (_, i) => (
                        <span key={i} className="w-1 shrink-0 rounded-full bg-gold/70 transition-all duration-500" style={{ height: `${12 + ((i * 17 + active * 23) % 66)}%`, opacity: 0.25 + ((i % 5) * 0.12) }} />
                    ))}
                </div>
                <p className="min-h-20 text-sm font-light leading-relaxed text-white/70 sm:text-base">{steps[active].detail}</p>
            </div>
            <div>
                <div className="mb-4 flex gap-2" role="group" aria-label="Preview steps">
                    {steps.map((step, i) => (
                        <button key={step.title} type="button" onClick={() => setActive(i)} aria-pressed={active === i} aria-label={`${step.title} preview step`}
                            className={`flex-1 border-t pt-3 text-left font-mono text-[9px] uppercase tracking-[0.1em] transition-colors sm:text-[10px] ${active === i ? "border-gold text-gold" : "border-white/15 text-white/40 hover:text-white/75"}`}>
                            {String(i + 1).padStart(2, "0")}<span className="hidden sm:inline"> · {step.title}</span>
                        </button>
                    ))}
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-white/30">Illustrative UI only · not the live app or model output</p>
            </div>
        </div>
    );
};

const Stage = ({ project }: { project: Project }) => <ProjectPreview key={project.id} project={project} />;

interface CaseFileProps {
    index: number;
    onNavigate: (index: number) => void;
    onClose: () => void;
}

/**
 * Full-screen case file for a project: problem → approach → outcome, with a
 * small interactive concept preview. Esc closes, ← / → move between projects.
 */
const CaseFile = ({ index, onNavigate, onClose }: CaseFileProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const closing = useRef(false);
    const lenis = useLenis();

    const project = projects[index];
    const count = projects.length;
    const go = (d: number) => onNavigate((index + d + count) % count);

    // Freeze the page behind, and hand focus back to whatever opened us.
    useEffect(() => {
        const opener = document.activeElement as HTMLElement | null;
        lenis?.stop();
        closeRef.current?.focus({ preventScroll: true });
        return () => {
            lenis?.start();
            opener?.focus({ preventScroll: true });
        };
    }, [lenis]);

    useGSAP(() => {
        gsap.timeline()
            .fromTo(rootRef.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" })
            .from("[data-reveal]", { y: 28, opacity: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, "-=0.3");
    }, { scope: rootRef });

    const close = () => {
        if (closing.current) return;
        closing.current = true;
        gsap.to(rootRef.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "expo.inOut", onComplete: onClose });
    };

    // New project: back to the top, content fades in again.
    useEffect(() => {
        scrollRef.current?.scrollTo({ top: 0 });
    }, [index]);

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Escape") return close();
        const tag = (e.target as HTMLElement).tagName;
        if (e.key === "ArrowRight" && tag !== "INPUT") return go(1);
        if (e.key === "ArrowLeft" && tag !== "INPUT") return go(-1);
        if (e.key !== "Tab") return;
        const items = Array.from(rootRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };

    const navButton = "grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-gold/60 hover:text-white";

    return createPortal(
        <div
            ref={rootRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-file-title"
            onKeyDown={onKeyDown}
            className="fixed inset-0 z-100 bg-ink text-white"
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
        >
            <div aria-hidden style={grainLayer(0.5)} />

            <div ref={scrollRef} data-lenis-prevent className="relative h-full overflow-y-auto overscroll-contain">
                {/* Top bar */}
                <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-ink/85 px-6 py-4 backdrop-blur-sm sm:px-10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                        <span className="text-gold">case file {pad(index + 1)}</span> / {pad(count)}
                    </p>
                    <div className="flex items-center gap-2">
                        <button type="button" onClick={() => go(-1)} aria-label="Previous project" data-cursor="previous" className={navButton}>
                            <ArrowLeft className="size-4" aria-hidden />
                        </button>
                        <button type="button" onClick={() => go(1)} aria-label="Next project" data-cursor="next" className={navButton}>
                            <ArrowRight className="size-4" aria-hidden />
                        </button>
                        <button ref={closeRef} type="button" onClick={close} aria-label="Close case file" data-cursor="close" className={`${navButton} ml-2`}>
                            <X className="size-4" aria-hidden />
                        </button>
                    </div>
                </div>

                <article
                    key={project.id}
                    className="grid grid-cols-1 gap-x-14 gap-y-10 px-6 pb-16 pt-6 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-10 xl:gap-x-20
                        animate-[fadeIn_0.5s_ease-out_both]"
                >
                    {/* Head */}
                    <header className="lg:col-start-1 lg:row-start-1">
                        <p data-reveal className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
                            {project.frameworks.slice(0, 3).join(" · ")}
                        </p>
                        <h2 id="case-file-title" data-reveal className="mt-5 text-5xl sm:text-7xl xl:text-8xl font-extralight leading-[0.95] tracking-[-0.035em]">
                            {project.name}
                        </h2>
                        <p data-reveal className="mt-5 max-w-[30ch] font-serif text-2xl italic leading-snug text-white/70 sm:text-3xl">
                            {project.caseFile.tagline}
                        </p>
                    </header>

                    {/* Demo */}
                    <div data-reveal className="lg:sticky lg:top-24 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[min(36rem,calc(100svh-8rem))]">
                        <Stage key={project.id} project={project} />
                    </div>

                    {/* Details */}
                    <div className="lg:col-start-1 lg:row-start-2">
                        <dl className="flex flex-col gap-7">
                            {(["problem", "approach", "outcome"] as const).map((k, i) => (
                                <div key={k} data-reveal className="border-t border-white/10 pt-5">
                                    <dt className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                                        <span className="text-gold">{pad(i + 1)}</span> {k}
                                    </dt>
                                    <dd className="mt-3 text-base font-light leading-relaxed text-white/70 lg:text-lg">{project.caseFile[k]}</dd>
                                </div>
                            ))}
                        </dl>

                        <ul data-reveal className="mt-8 flex flex-wrap gap-2">
                            {project.frameworks.map((f) => (
                                <li key={f} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                                    {f}
                                </li>
                            ))}
                        </ul>

                        <div data-reveal className="mt-10 flex flex-wrap gap-3">
                            {[project.href, project.live, project.video, project.document && project.document !== project.href ? project.document : undefined]
                                .filter((href): href is string => Boolean(href))
                                .map((href) => (
                                    <a
                                        key={href}
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-cursor="open"
                                        className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm text-ink transition-colors hover:bg-gold"
                                    >
                                        {linkLabel(href)}
                                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                                    </a>
                                ))}
                            {!project.href && !project.video && <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/35">No public link yet</p>}
                        </div>
                    </div>
                </article>
            </div>
        </div>,
        document.body,
    );
};

export default CaseFile;
