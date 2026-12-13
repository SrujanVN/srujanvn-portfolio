export type ApproachStep = {
    title: string;
    body: string;
};

export const approach = {
    title: "How I Work",
    subTitle: "From data to explanation",
    text: "Good healthcare AI starts with\nwell-framed data and careful evaluation.\nI build the model, inspect its reasoning,\nand make the result easier to review.",
    stages: ["Data", "Model", "Explain", "Review"],
    bottleneck: 2,
    steps: [
        { title: "Frame", body: "Define the clinical question, the data available and the limits of what a model can responsibly answer." },
        { title: "Prepare", body: "Build a repeatable preprocessing path for imaging, signals or clinical features, with attention to validation boundaries." },
        { title: "Model", body: "Train and compare approaches suited to the task, then evaluate them on held-out data." },
        { title: "Explain", body: "Use methods such as Grad-CAM, LIME or SHAP to examine the evidence behind a prediction." },
        { title: "Communicate", body: "Present results with context through a clear interface or report that supports expert review." },
    ] satisfies ApproachStep[],
    aiTrace: [
        { text: "prepare input", status: "ok" },
        { text: "run model", status: "ok" },
        { text: "inspect explanation", status: "ok" },
    ],
    caption: "The pipeline graphic is an illustrative interface demo, not clinical data or live model output. Research prototypes shown here are not medical devices.",
};
