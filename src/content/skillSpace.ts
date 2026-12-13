import { skills } from "./skills";
import { projects } from "./projects";

export const related: [string, string][] = [
    ["PyTorch", "Deep Learning"],
    ["TensorFlow", "Deep Learning"],
    ["Computer Vision", "OpenCV"],
    ["Explainable AI", "Grad-CAM"],
    ["Explainable AI", "LIME"],
    ["Explainable AI", "SHAP"],
    ["Python", "PyTorch"],
    ["Python", "Scikit-learn"],
    ["FastAPI", "React"],
    ["Docker", "FastAPI"],
    ["n8n", "Notion API"],
    ["LightGBM", "Scikit-learn"],
];

export const aliases: Record<string, string[]> = {
    vision: ["Computer Vision", "Deep Learning", "OpenCV", "PyTorch", "Explainable AI"],
    xai: ["Explainable AI", "Grad-CAM", "LIME", "SHAP", "GradientSHAP"],
    explainability: ["Explainable AI", "Grad-CAM", "LIME", "SHAP", "GradientSHAP"],
    imaging: ["Computer Vision", "OpenCV", "PyTorch", "TensorFlow"],
    ml: ["Machine Learning", "Deep Learning", "Scikit-learn", "LightGBM"],
    ai: ["Machine Learning", "Deep Learning", "Explainable AI", "LLM Workflows"],
    deploy: ["Docker", "Docker Compose", "Flask", "FastAPI", "Linux"],
    web: ["React", "Next.js", "TypeScript", "JavaScript", "Flask", "FastAPI"],
    automation: ["n8n", "Notion API", "LLM Workflows"],
    data: ["NumPy", "Pandas", "SQL", "Scikit-learn"],
};

export const suggestions = ["vision", "xai", "ml", "data", "deploy", "automation"];

const extraUsage: Record<string, string[]> = {
    "Explainable AI": ["NeuroAid", "LungMultiNet", "Colorectal Histopathology AI", "DR-XAI"],
    "Computer Vision": ["NeuroAid", "LungMultiNet", "Brain Tumor MRI Classification"],
    "Machine Learning": ["Stroke Risk Prediction", "Breast Cancer Early Detection Assistant"],
    "LLM Workflows": ["Healthcare Reminder AI"],
};

export const usageFor = (skill: string): string[] => {
    const key = skill.toLowerCase();
    const direct = projects.filter((p) => p.frameworks.some((f) => f.toLowerCase() === key)).map((p) => p.name);
    return [...new Set([...direct, ...(extraUsage[skill] ?? [])])];
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9+#]+/g, " ").trim();

export const searchSkills = (query: string): Map<string, number> => {
    const q = norm(query);
    const out = new Map<string, number>();
    if (q.length < 2) return out;

    const bump = (skill: string, score: number) => out.set(skill, Math.max(out.get(skill) ?? 0, score));

    for (const group of skills) {
        const cat = norm(group.category);
        for (const skill of group.items) {
            const s = norm(skill);
            if (s === q) bump(skill, 0.99);
            else if (s.includes(q) || s.split(" ").some((w) => w.startsWith(q))) bump(skill, 0.94);
            else if (cat.includes(q)) bump(skill, 0.72);
        }
    }
    for (const [key, list] of Object.entries(aliases)) {
        if (key === q || (q.length >= 3 && key.startsWith(q))) list.forEach((skill, i) => bump(skill, 0.91 - i * 0.03));
    }
    return out;
};
