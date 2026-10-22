export type Project = {
    id: string;
    project: string;
    category: string;
    layout: string;
    slug: string;
    client: string;
    services: string;
    year: string;
    challenge: string;
    solution: string;
    image: string;
    gallery?: string[];
    liveUrl?: string;
    repoUrl?: string;
    imageFit?: string;
    techStack?: string[];
};

export const PROJECTS: Project[] = [
    {
        project: "ASTHRA Welcome Robot",
        id: "12",
        category: "Interactive Web Application",
        layout: "Standard",
        slug: "asthra-welcome-robot",
        client: "SJCET Asthra 11.0",
        services: "Next.js, TypeScript, Three.js, Supabase",
        year: "2026",
        liveUrl: "https://asthra-welcome-robot.vercel.app/",
        repoUrl: "https://github.com/dennis-sabu/ASTHRA-Welcome-Robot",
        challenge: "Festival visitors need quick answers about events, venues, schedules, and registration, while organisers need a consistent welcome experience across a large campus. A static notice board or printed programme cannot adapt to individual questions or capture on-site feedback.",
        solution: "A browser-based welcome robot interface for Asthra 11.0 that combines a voice-guided event directory, an ID scanning station, and a feedback flow. A speech-synthesis state machine and intent matcher respond to event, venue, schedule, and registration queries; camera captures are compressed and sent to an OCR endpoint for name recognition, with results read aloud and shown in the HUD. The Next.js app uses Three.js for the animated background, Supabase for feedback storage, and an admin view for reviewing responses.",
        image: "/asthra-robot.webp",
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js", "Web Speech API", "Supabase"]
    },
    {
        project: "FlowState — OLAM 2.0",
        id: "10",
        category: "Full-Stack Development",
        layout: "Standard",
        slug: "flowstate-olam-2",
        client: "Hackathon Project",
        services: "Next.js, Supabase, TypeScript, ESP32, Groq",
        year: "2026",
        liveUrl: "https://olam-2-0.vercel.app/",
        repoUrl: "https://github.com/dennis-sabu/OLAM2.0-TITENS",
        challenge: "Static task managers treat every day as if it offers the same capacity. For students, usable focus time changes with sleep, stress, energy, and deadline pressure, so fixed to-do lists often produce unrealistic plans and carried-over work.",
        solution: "FlowState turns a short daily check-in into a realistic study plan. A deterministic engine calculates capacity from available time, energy, stress and sleep, scores tasks by deadline and priority, then applies KEEP, REDUCE or MOVE decisions. Built with Next.js, Supabase auth and Postgres with row-level security, Groq-powered task parsing and insights, and an ESP32 desk companion that receives the top two tasks over Web Bluetooth.",
        image: "/olam.webp",
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Groq", "ESP32", "Web Bluetooth"]
    }, {
        project: "MediLink",
        id: "05",
        category: "Hackathon Project",
        layout: "Standard",
        slug: "medilink",
        client: "Hackathon Project",
        services: "Web Development, UI Design",
        year: "2025",
        liveUrl: "https://esv31x.vercel.app/",
        challenge: "During medical emergencies, seconds count. However, critical patient data is often siloed across different hospital systems or physical paper records, making it difficult for first responders and doctors to access vital history, allergies, and current medications instantly. This fragmentation can lead to delayed treatment and preventable errors.",
        solution: "MediLink was prototyped as a centralized, emergency-first dashboard that aggregates essential patient data into a clean, readable interface. Designed for speed and clarity, the UI prioritizes visibility and quick navigation. We implemented secure data handling patterns and responsive layouts to ensure the system is accessible on tablets and hospital workstations alike, providing a unified view that can save lives.",
        image: "/medilink.webp"
    },
    {
        project: "CampusNet",
        id: "11",
        category: "Full-Stack Development",
        layout: "Standard",
        slug: "campusnet",
        client: "Personal Project",
        services: "Next.js, TypeScript, Supabase, Tailwind CSS",
        year: "2026",
        liveUrl: "https://aser-eosin.vercel.app/",
        repoUrl: "https://github.com/dennis-sabu/CampusNet",
        challenge: "Campus resources, skills and spare seats are usually exchanged through scattered WhatsApp groups and notice boards. Students have no structured way to see what is available, confirm who they are dealing with, or keep a conversation tied to the item or ride in question.",
        solution: "CampusNet is a student-focused resource network built around four listing types: resources, needs, rides, and skills. Students can publish items with pricing or sharing terms, post requests, offer seats, and list skills, then start a conversation that stays linked to the relevant listing. The app uses Next.js server actions and Supabase for authentication, Postgres data, and realtime chat, with profile verification status and optional WhatsApp contact.",
        image: "/campusnet.webp",
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"]
    },

    {
        project: "ASTHRA Vision",
        id: "13",
        category: "Computer Vision",
        layout: "Standard",
        slug: "asthra-vision",
        client: "ASTHRA Welcome Robot",
        services: "Python, OpenCV, Ultralytics YOLO, Raspberry Pi",
        year: "2026",
        repoUrl: "https://github.com/dennis-sabu/asthra-vision",
        challenge: "A welcome robot needs to know which visitor it is addressing and where that person is in the frame before it can turn or respond. Raw per-frame detections are noisy, and switching targets whenever another person appears breaks continuity.",
        solution: "ASTHRA Vision is the computer vision subsystem for the ASTHRA welcome robot. It runs YOLO person detection on webcam or ESP32-CAM frames, locks a target with IoU matching and a timeout, smooths position using an exponential moving average, and derives distance, screen zone, and a virtual neck yaw angle. The repository includes Raspberry Pi 4 deployment scripts and NCNN export guidance; physical servo control is not implemented yet.",
        image: "/asthra-vision.webp",
        techStack: ["Python", "OpenCV", "Ultralytics YOLO", "Raspberry Pi"]
    },
    {
        project: "Highrange Updates",
        id: "00",
        category: "YouTube Channel Website",
        layout: "Featured",
        slug: "highrange-updates",
        client: "Highrange Updates",
        services: "Next.js, GSAP, Lenis, YouTube API",
        year: "2025",
        liveUrl: "https://highrangeupdates.pages.dev/",
        challenge: "Designing a digital gateway for the 'Highrange Updates' YouTube channel that captures the essence of Idukki's high ranges. The goal was to create a platform that not only aggregates video content but also serves as a premium travel guide, requiring a seamless integration of video feeds with a high-end, nature-inspired aesthetic.",
        solution: "Built with Next.js for speed and SEO, the site features a custom YouTube API integration to fetch the latest uploads automatically. We used GSAP and Lenis to create a smooth, premium scrolling experience that mirrors the serene landscapes of the high ranges. The design focuses on visual storytelling, using large imagery and polished animations.",
        image: "/highrange.webp"
    },
    {
        project: "NoteBin",
        id: "01",
        category: "Web Application",
        layout: "Standard",
        slug: "notebin",
        client: "Personal Project",
        services: "Full-Stack Development, UI Design",
        year: "2025",
        liveUrl: "https://notebin-two.vercel.app/",
        challenge: "In the fast-paced academic and professional world, students and lifelong learners often struggle to find a centralized, secure, and intuitive platform to store their varied learning materials. Traditional note-taking apps can be cluttered, overly complex, or restricted by aggressive paywalls, leading to fragmented information across devices.",
        solution: "NoteBin was engineered as a streamlined, high-performance web application to solve this fragmentation. Built using the robustness of Next.js and the utility-first styling of Tailwind CSS, it offers a distraction-free environment for content management. We integrated Supabase for real-time, secure data persistence, ensuring users can access their notes from anywhere. Smooth interactions powered by GSAP and Lenis scrollcreate a premium, 'Gen Z' feel that makes the mundane task of data entry feel engaging and fluid.",
        image: "/notebin.webp"
    },
    {
        project: "DeepChat",
        id: "02",
        category: "AI Web Application",
        layout: "Wide",
        slug: "deepchat",
        client: "Personal Project",
        services: "Frontend & AI Integration",
        year: "2025",
        liveUrl: "https://deepchat-ashy.vercel.app/",
        challenge: "Building a conversational interface that feels as natural and responsive as industry leaders like ChatGPT is a significant technical hurdle. Users expect instantaneous feedback, secure authentication, and a history of their interactions, all wrapped in a visually cohesive, dark-mode aesthetic that reduces eye strain during long coding or writing sessions.",
        solution: "DeepChat delivers a state-of-the-art conversational experience by leveraging the speed of Next.js and the flexibility of Tailwind CSS. Authentication is handled seamlessly via Clerk, ensuring user data privacy without friction. The application uses Firebase for scalable chat history storage, allowing users to pick up conversations exactly where they left off. The UI is heavily polished with GSAP animations, giving typing indicators and message bubbles a distinct, modern dynamism.",
        image: "/deepchat.webp"
    },

    {
        project: "Johns Jose Portfolio",
        id: "johns-jose-portfolio",
        category: "Portfolio Website",
        layout: "Standard",
        slug: "johns-jose-portfolio",
        client: "Johns Jose",
        services: "Web Development, UI/UX, YouTube API",
        year: "2026",
        liveUrl: "https://johnsjoseweb.vercel.app/",
        challenge: "Creating a standout portfolio that effectively showcases the diverse skillset of a developer while maintaining a clean, modern aesthetic.",
        solution: "A sleek, high-performance portfolio website built with modern web technologies. It features smooth transitions, a curated selection of projects, and a focus on user experience.",
        image: "/johns.webp"
    },
    {
        project: "MediTrack",
        id: "06",
        category: "Hackathon Project",
        layout: "Standard",
        slug: "meditrack",
        client: "Hackathon Project",
        services: "Web App Development",
        year: "2025",
        liveUrl: "https://esp31.vercel.app/",
        challenge: "While MediLink handles emergency access, day-to-day health management remains a chore for patients. Tracking medications, appointments, and symptom history is often done via loose papers or forgotten entirely, leading to poor adherence to treatment plans and disjointed long-term care.",
        solution: "MediTrack serves as the patient-facing companion to the MediLink ecosystem. It is a minimal, tracking-focused web application that makes logging daily health metrics effortless. With a focus on large tap targets and clear typography, it encourages daily engagement. The data flows securely into the broader medical record system, bridging the gap between daily patient habits and clinical oversight.",
        image: "/meditrack.webp"
    },
    {
        project: "StackBox",
        id: "07",
        category: "AI Tools Platform",
        layout: "Standard",
        slug: "stackbox",
        client: "Personal Project",
        services: "Web Development, Curation",
        year: "2025",
        liveUrl: "https://stack-box-nine.vercel.app/",
        challenge: "The explosion of AI tools has created a paradox of choice. Developers and creators are overwhelmed by the sheer volume of new utilities releasing daily, wasting hours testing tools that don't fit their needs or switching between dozens of browser tabs to access their stack.",
        solution: "StackBox acts as the ultimate curator and workstation for the AI era. It aggregates the most powerful AI tools into a single, unified dashboard. We focused on creating a highly visual, grid-based interface that allows users to categorize, rate, and quickly launch their favorite tools. The platform streamlines workflows by providing one home base for all generative AI tasks.",
        image: "/stack.webp"
    },

    {
        project: "V1 Portfolio",
        id: "03",
        category: "Portfolio Website",
        layout: "Featured",
        slug: "dennis-sabu-portfolio",
        client: "Self",
        services: "UI Design, Frontend Development",
        year: "2025",
        liveUrl: "https://dennis-smoky.vercel.app/",
        challenge: "Designing a portfolio for oneself is often the hardest project. The challenge was to present a diverse range of technical skills—from backend logic to dynamic frontend motion—without overwhelming the visitor or cluttering the visual hierarchy.",
        solution: "V1 Portfolio stands as a testament to 'less is more'. Using a stark black-and-white palette, it puts typography and motion at the forefront. Every transition is carefully timed to guide the user's eye. It serves not just as a gallery of work, but as a demonstration of the developer's philosophy: that code should be invisible, leaving only the experience behind.",
        image: "/portfolio.webp",
        imageFit: "object-left"
    },


    {
        project: "KeepUp",
        id: "09",
        category: "Mobile App",
        layout: "Standard",
        slug: "keepup-app",
        client: "Personal Project",
        services: "Flutter Development, UI Design",
        year: "2025",
        challenge: "In an era of notification fatigue, people often ignore their task reminders. Standard to-do apps are either too simple (lacking critical timing features) or too complex (requiring a manual to use). Users needed a 'set and forget' system that was reliable above all else.",
        solution: "KeepUp is a native Flutter application built with a single purpose: reliability. We stripped away the bloat of project management tools to focus on the core loop of creating a task and getting notified. The UI is designed for thumb-reachability and speed. We implemented a custom notification engine to ensure reminders fire even in deep-sleep modes, wrapping it all in a sleek, dark-themed mobile interface that respects the user's battery and attention span.",
        image: "/keepup.webp",
        gallery: ["/keepup-dashboard.webp", "/keepup-newtask-page.webp", "/keepup-ondording.webp"]
    },

];
