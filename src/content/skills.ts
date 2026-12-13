export type SkillGroup = {
    category: string;
    items: string[];
};

export const skills: SkillGroup[] = [
    {
        category: "Machine Learning & Explainability",
        items: ["Machine Learning", "Deep Learning", "Computer Vision", "Explainable AI", "Grad-CAM", "LIME", "SHAP", "GradientSHAP"],
    },
    {
        category: "Frameworks & Libraries",
        items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "LightGBM", "OpenCV", "NumPy", "Pandas", "Matplotlib"],
    },
    {
        category: "Languages",
        items: ["Python", "Java", "C", "C++", "JavaScript", "TypeScript", "SQL"],
    },
    {
        category: "Web & APIs",
        items: ["React", "Next.js", "Flask", "FastAPI", "HTML/CSS"],
    },
    {
        category: "Deployment & Automation",
        items: ["Docker", "Docker Compose", "Git/GitHub", "Linux", "n8n", "Notion API", "LLM Workflows"],
    },
];
