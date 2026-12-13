import { lazy, Suspense } from "react"
import SectionHeader from "./UI/SectionHeader"
import { profile } from "../content/profile"
import { ArrowDown, ArrowUpRight } from "lucide-react"

// Loaded as its own chunk after the preloader, so it never delays first paint.
const FlowField = lazy(() => import("./UI/FlowField"))

const Hero = ({ ready }: { ready: boolean }) => {
    return (
        <section id="home" className="relative flex flex-col justify-end min-h-screen">
            {ready && (
                <Suspense fallback={null}>
                    <div className="absolute inset-0 animate-[fadeIn_1.6s_ease-out_both]">
                        <FlowField />
                    </div>
                </Suspense>
            )}
            <div className="relative">
                <SectionHeader
                    as="h1"
                    title={profile.shortName}
                    label={`${profile.role} · ${profile.industry}`}
                    text={profile.tagline}
                    withScrollTrigger={false}
                    play={ready}
                />
                <div className="relative z-10 mt-8 flex flex-wrap gap-3 px-6 sm:px-10 md:px-16 lg:px-24">
                    <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm text-black transition-colors hover:bg-gold">
                        Explore my work <ArrowDown className="size-4" aria-hidden />
                    </a>
                    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm text-white transition-colors hover:border-gold hover:text-gold">
                        View résumé <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Hero
