import type { Link } from "./profile";
import { profile } from "./profile";
import { projects } from "./projects";
import { focusAreas } from "./expertise";
import { skills } from "./skills";

export type NavItem = Link & {
    /** Shown beside the page map in the fullscreen menu while the link is hovered or focused. */
    preview: {
        line: string;
        meta: string;
    };
};

const skillCount = new Set(skills.flatMap((g) => g.items)).size;

export const navItems: NavItem[] = [
    {
        name: "Home",
        href: "#home",
        preview: { line: profile.shortName, meta: `${profile.role} · ${profile.industry}` },
    },
    {
        name: "About",
        href: "#about",
        preview: { line: "Biomedical AI, explained.", meta: "background · research interests" },
    },
    {
        name: "Expertise",
        href: "#expertise",
        preview: { line: focusAreas[0].title, meta: `${focusAreas.length} focus areas` },
    },
    {
        name: "Approach",
        href: "#approach",
        preview: { line: "From data to explanation.", meta: "frame · prepare · model · explain · review" },
    },
    {
        name: "Research",
        href: "#research",
        preview: { line: "Accepted research.", meta: "LungMultiNet · ICICSCI ’26" },
    },
    {
        name: "Projects",
        href: "#projects",
        preview: { line: "Medical AI in practice.", meta: `${projects.length} projects · case files & previews` },
    },
    {
        name: "Skills",
        href: "#skills",
        preview: { line: "Skills & tools", meta: `${skills.length} groups · ${skillCount} skills` },
    },
    {
        name: "Contact",
        href: "#contact",
        preview: { line: "Let's build something.", meta: profile.email },
    },
];
