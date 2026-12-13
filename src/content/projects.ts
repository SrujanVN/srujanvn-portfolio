export type Project = {
    id: number;
    name: string;
    description: string;
    href: string;
    live?: string;
    video?: string;
    document?: string;
    image: string;
    frameworks: string[];
    category: string;
    caseFile: {
        tagline: string;
        problem: string;
        approach: string;
        outcome: string;
    };
};

export const projects: Project[] = [
    {
        id: 1,
        name: "NeuroAid",
        description: "A multimodal decision-support platform for Parkinson’s screening, combining signals from MRI, voice, handwriting movement and clinical symptom scores with explainable AI.",
        href: "https://github.com/SrujanVN/Early-Parkinson-s-Detection-Analysis-via-xAI",
        video: "https://youtu.be/-2Xy-vN9HwQ",
        image: "/projects/neuroaid.svg",
        frameworks: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Grad-CAM", "LIME", "Flask", "React", "Docker"],
        category: "multimodal screening · xai",
        caseFile: {
            tagline: "Four kinds of signal, one explainable view.",
            problem: "Early Parkinson’s indicators can appear across movement, voice, imaging and symptoms, each capturing a different part of a patient’s presentation.",
            approach: "Combines models across structural MRI, acoustic voice recordings, handwriting kinematics and clinical symptom scores, with Grad-CAM and LIME visual explanations and PDF reporting.",
            outcome: "A research prototype designed to bring multiple signals and their explanations into one clinical decision-support workflow.",
        },
    },
    {
        id: 2,
        name: "LungMultiNet",
        description: "An explainable multi-pathway framework for lung cancer analysis across CT scans, chest radiographs and clinical cohorts.",
        href: "https://github.com/SrujanVN/Multimodal-Lung-Cancer-Detection-Research",
        video: "https://youtu.be/gb8Gy-uV1K4",
        image: "/projects/lungmultinet.svg",
        frameworks: ["Python", "PyTorch", "Scikit-learn", "Grad-CAM", "LIME", "SHAP", "Flask", "React", "Docker"],
        category: "medical imaging · explainable ai",
        caseFile: {
            tagline: "Three pathways for a broader clinical picture.",
            problem: "Lung cancer analysis spans different data types, while predictions need to be understandable as well as accurate.",
            approach: "Dedicated pipelines analyse CT scans, chest radiographs and 15-feature clinical cohorts. Grad-CAM, image LIME and cohort-level SHAP surface complementary explanations.",
            outcome: "A multi-pathway research platform with patient-level validation and downloadable evaluation reports.",
        },
    },
    {
        id: 3,
        name: "Colorectal Histopathology AI",
        description: "An ensemble classifier for eight colorectal tissue phenotypes, paired with visual explanations to inspect model predictions.",
        href: "https://github.com/SrujanVN/Colorectal-Histopathology-AI",
        video: "https://youtu.be/uI_yoFsACN4",
        image: "/projects/colorectal.svg",
        frameworks: ["Python", "PyTorch", "FastAPI", "React", "Grad-CAM", "LIME", "GradientSHAP"],
        category: "histopathology · xai",
        caseFile: {
            tagline: "Eight tissue types, with the reasoning in view.",
            problem: "Histopathology classification needs both fine-grained predictions and tools for examining which image regions influenced them.",
            approach: "Uses an ensemble of ResNet50, MobileNetV2, EfficientNet-B3 and DenseNet121 with Grad-CAM, LIME and GradientSHAP explanations.",
            outcome: "Reports 96.25% test accuracy and 0.9985 mean AUC on the project’s evaluation; a related manuscript is in preparation.",
        },
    },
    {
        id: 4,
        name: "DR-XAI",
        description: "An in-development explainable deep learning pipeline for diabetic retinopathy staging and retinal lesion localization.",
        href: "https://github.com/SrujanVN/DR-XAI-Explainable-Deep-Learning-for-Multi-Stage-Diabetic-Retinopathy-Detection",
        image: "/projects/dr-xai.svg",
        frameworks: ["Python", "PyTorch", "Computer Vision", "Explainable AI"],
        category: "retinal imaging · in development",
        caseFile: {
            tagline: "Retinal screening with the evidence made visible.",
            problem: "Multi-stage grading can miss the clinical value of showing where a model detects retinal lesions.",
            approach: "Developing a deep learning pipeline for fine-grained diabetic retinopathy staging and lesion localization from fundus images.",
            outcome: "Currently in development; the repository tracks the ongoing research work.",
        },
    },
    {
        id: 5,
        name: "Stroke Risk Prediction",
        description: "A clinical risk-stratification web application that estimates stroke probability and highlights leading contributing factors.",
        href: "https://github.com/SrujanVN/STROKE-PREDICTION-POWERED-BY-MACHINE-LEARNING",
        video: "https://youtu.be/LHUcyvJyzzo",
        image: "/projects/stroke.svg",
        frameworks: ["Python", "LightGBM", "Scikit-learn", "Flask", "JavaScript", "HTML/CSS"],
        category: "clinical prediction",
        caseFile: {
            tagline: "A probability, with its leading risk factors beside it.",
            problem: "A risk score alone gives people little context for understanding which inputs most influenced the estimate.",
            approach: "Normalizes 16 demographic, lifestyle and physiological biomarkers with LightGBM and reports calibrated probabilities with the top three risk drivers.",
            outcome: "A web-based risk-stratification prototype that presents an estimate alongside factors for further review.",
        },
    },
    {
        id: 6,
        name: "Breast Cancer Early Detection Assistant",
        description: "A statistical learning assistant for early breast cancer risk assessment using clinical and cytological feature analytics.",
        href: "https://github.com/SrujanVN/Breast-Cancer-Early-Detection-Assistant",
        live: "https://breast-cancer-early-detection.netlify.app/",
        image: "/projects/breast-cancer.svg",
        frameworks: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "TypeScript"],
        category: "clinical prediction",
        caseFile: {
            tagline: "Structured risk summaries from clinical features.",
            problem: "Feature-based risk assessments can be difficult to interpret when results are presented without a clear summary.",
            approach: "Applies statistical learning to clinical and cytological features and organizes the output into a patient risk report.",
            outcome: "A research assistant prototype for exploring early risk assessment and structured reporting.",
        },
    },
    {
        id: 7,
        name: "Brain Tumor MRI Classification",
        description: "A convolutional neural network pipeline for classifying brain tumors from structural MRI scans.",
        href: "https://github.com/SrujanVN/BRAIN_TUMOR",
        image: "/projects/brain-tumor.svg",
        frameworks: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy", "Medical Imaging"],
        category: "medical imaging",
        caseFile: {
            tagline: "MRI classification, from preprocessing through evaluation.",
            problem: "Structural MRI classification depends on robust image preparation and careful evaluation of model performance.",
            approach: "Builds a CNN workflow with image preprocessing, data augmentation and cross-validated evaluation.",
            outcome: "An end-to-end research project for automated tumor detection and classification from MRI scans.",
        },
    },
    {
        id: 8,
        name: "Healthcare Reminder AI",
        description: "An automated clinical appointment workflow built during the Bharat Unnati AI Fellowship, connecting patient schedules, personalized reminders and clinic summaries.",
        href: "https://www.notion.so/Healthcare-Reminder-AI-3568dca5aaf080a78145fdc05933db33?source=copy_link",
        document: "https://www.notion.so/Healthcare-Reminder-AI-3568dca5aaf080a78145fdc05933db33?source=copy_link",
        image: "/projects/healthcare-reminder.svg",
        frameworks: ["n8n", "Notion API", "OpenRouter", "Gmail", "Telegram"],
        category: "clinical workflow automation",
        caseFile: {
            tagline: "Appointment reminders and daily summaries, on a schedule.",
            problem: "Clinics need a consistent way to check upcoming treatments and keep patients informed without repetitive manual follow-up.",
            approach: "An n8n workflow queries patient records through the Notion API, filters upcoming schedules, drafts personalized HTML reminders via Gmail and sends daily summaries to Telegram.",
            outcome: "An automated reminder and reporting workflow built as a fellowship project at LearnersByte.",
        },
    },
    {
        id: 9,
        name: "Article Information Extractor",
        description: "A web tool for extracting and organizing key information from articles.",
        href: "https://github.com/SrujanVN/Article-Information-Extractor",
        live: "https://article-information-extractor.netlify.app/",
        image: "/projects/article-extractor.svg",
        frameworks: ["Article extraction", "Information organization"],
        category: "information extraction",
        caseFile: {
            tagline: "Turn long-form articles into structured information.",
            problem: "Finding and organizing key details in long articles can take time when information is spread across the text.",
            approach: "The project extracts useful information from article content and presents it in a more structured form.",
            outcome: "Try the live app or browse the repository for the implementation details.",
        },
    },
    {
        id: 10,
        name: "Plant Disease Classification",
        description: "A Flask-based CNN project that classifies plant leaf images as Healthy, Powdery or Rust.",
        href: "https://github.com/SrujanVN/Plant-Disease-Classification-Using-Deep-Learning",
        image: "/projects/plant-disease.svg",
        frameworks: ["Python", "TensorFlow", "Keras", "Flask", "HTML/CSS", "JavaScript"],
        category: "plant health · computer vision",
        caseFile: {
            tagline: "Classify leaf images across three plant-health categories.",
            problem: "Recognizing common plant diseases from leaf images can help people quickly sort healthy and affected samples.",
            approach: "Uses a convolutional neural network in a Flask application to classify images as Healthy, Powdery or Rust.",
            outcome: "The project includes a browser-based image upload flow; open GitHub for code and setup instructions.",
        },
    },
    {
        id: 11,
        name: "Poultry Guard",
        description: "A Streamlit proof of concept for poultry health monitoring, combining YOLO-based live detection and flock tracking with mortality case review and veterinary response workflows.",
        href: "https://github.com/SrujanVN/POULTRY_GUARD",
        image: "/projects/poultry-guard.svg",
        frameworks: ["Python", "Streamlit", "YOLO", "ONNX", "OpenCV", "SQLite"],
        category: "poultry health · computer vision",
        caseFile: {
            tagline: "Poultry monitoring that connects detection to case review.",
            problem: "Monitoring flock activity and responding consistently to possible mortality events can be difficult to coordinate.",
            approach: "A Streamlit proof of concept uses YOLO models with ONNX inference for camera and video detection, flock tracking, and a human-reviewed mortality-to-veterinary case workflow.",
            outcome: "The repository includes the application, models, and setup instructions. This is a proof of concept; some requirements are simulated or incomplete, and it is not a veterinary diagnostic system.",
        },
    },
    {
        id: 12,
        name: "BurgerHub",
        description: "A restaurant ordering and operations platform with a React storefront for menu browsing, cart and guest orders, plus a FastAPI backend and admin tools.",
        href: "https://github.com/SrujanVN/burgerhub",
        image: "/projects/burgerhub.svg",
        frameworks: ["React", "TypeScript", "Vite", "FastAPI", "Python", "PostgreSQL"],
        category: "restaurant ordering · full stack",
        caseFile: {
            tagline: "A customer ordering flow backed by restaurant operations tools.",
            problem: "Restaurants need one place to present a searchable menu, collect orders, and manage daily operations.",
            approach: "The React and TypeScript storefront supports menu browsing, category filtering, search, cart management, and guest checkout. A FastAPI backend provides ordering and admin workflows with PostgreSQL as the durable datastore.",
            outcome: "The repository includes the frontend, API, and operational foundation. Payment processing, production deployment, and production security review remain follow-up work; no live demo is listed.",
        },
    },
];
