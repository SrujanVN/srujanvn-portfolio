export type Checkpoint = {
    at: number;
    tag: string;
    title: string;
    subtitle: string;
    body: string;
};

export const trajectory = {
    title: "Trajectory",
    subTitle: "Education to applied research",
    text: "Grounded in computer science,\nshaped by healthcare AI research,\nand still learning with every build.",
    checkpoints: [
        {
            at: 0.08,
            tag: "2022 — 2026 · education",
            title: "Computer Science & AI",
            subtitle: "B.E. · VTU · 8.3 / 10",
            body: "Completed a Bachelor of Engineering in Computer Science and Engineering (Artificial Intelligence) at Maharaja Institute of Technology Mysore, with First Class with Distinction.",
        },
        {
            at: 0.42,
            tag: "research · biomedical ai",
            title: "Building & investigating",
            subtitle: "Medical imaging · xAI",
            body: "Developed projects across MRI, CT, chest radiographs, histopathology, retinal imaging and clinical prediction, with a focus on explaining model outputs.",
        },
        {
            at: 0.76,
            tag: "jan — may 2026 · fellowship",
            title: "Applied AI",
            subtitle: "Bharat Unnati AI Fellowship",
            body: "Completed a four-month AI internship with LearnersByte, building a healthcare reminder workflow and applied AI automation projects.",
        },
    ] satisfies Checkpoint[],
};
