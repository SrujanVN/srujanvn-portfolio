export type FocusArea = {
    title: string;
    description: string;
    items: { title: string; description: string }[];
};

export const focusAreas: FocusArea[] = [
    {
        title: "Medical Imaging & Computer Vision",
        description: "Building image analysis pipelines for MRI, CT, radiographs, retinal fundus images and histopathology.",
        items: [
            { title: "Medical Image Analysis", description: "Classification and analysis across imaging modalities" },
            { title: "Computer Vision", description: "Image preprocessing, augmentation and feature learning" },
            { title: "Deep Learning", description: "CNN ensembles for medical imaging tasks" },
        ],
    },
    {
        title: "Explainable AI for Healthcare",
        description: "Making model behaviour easier to inspect through visual explanations and feature attribution.",
        items: [
            { title: "Grad-CAM", description: "Visual heatmaps for image model attention" },
            { title: "LIME", description: "Local explanations for individual predictions" },
            { title: "SHAP", description: "Feature attribution for clinical cohorts" },
        ],
    },
    {
        title: "Multimodal & Clinical Prediction",
        description: "Exploring how clinical features and signals from different modalities can complement one another.",
        items: [
            { title: "Multimodal Learning", description: "Combining imaging, audio, movement and clinical data" },
            { title: "Risk Prediction", description: "Clinical prediction with interpretable risk drivers" },
            { title: "Model Evaluation", description: "Patient-level validation and evaluation reporting" },
        ],
    },
    {
        title: "Clinical Decision Support",
        description: "Prototyping practical interfaces and workflows that put AI analysis into context.",
        items: [
            { title: "Clinical Reporting", description: "Structured downloadable reports for review" },
            { title: "Healthcare Automation", description: "Appointment reminders and clinic summaries" },
            { title: "Full-Stack Prototyping", description: "Web interfaces for research and applied AI" },
        ],
    },
];
