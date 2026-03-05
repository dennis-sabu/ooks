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
};

export const PROJECTS: Project[] = [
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
        project: "AI Personal Assistant",
        id: "08",
        category: "AI Web Application",
        layout: "Wide",
        slug: "ai-personal-assistant",
        client: "Personal Project",
        services: "AI Integration, Voice UI",
        year: "2025",
        liveUrl: "https://chatbot-lac-eight-14.vercel.app/",
        challenge: "Most virtual assistants feel robotic and slow. Users want an assistant that not only answers questions but does so with personality and speed, mimicking a real human interaction rather than a database query. Latency and clunky text-to-speech interfaces often break the immersion.",
        solution: "This project re-imagines the virtual assistant with a focus on fluidity and voice. By integrating advanced Google APIs for speech synthesis and recognition, combined with a highly reactant frontend, we achieved a conversational flow that feels near-instant. The visual interface pulses and reacts to voice input, creating a sense of presence and intelligence that static chat windows lack.",
        image: "/chatbot.webp"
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
        project: "V2 Portfolio Template",
        id: "04-V2",
        category: "Portfolio Website",
        layout: "Standard",
        slug: "v2-portfolio-template",
        client: "Self",
        services: "UI Design, Frontend Development",
        year: "2025",
        liveUrl: "https://dennissabu.vercel.app/",
        challenge: "Designers and developers often struggle to balance personality with professionalism. The goal was to create a secondary design language that offered a different 'flavor'—more experimental and grid-breaking—while retaining the core usability principles of V1.",
        solution: "V2 pushes the boundaries of standard web layouts. It employs asymmetrical grids, aggressive negative space, and experimental navigation patterns. It's designed for those who want to make a bold statement immediately. Dark modes are deeper, font pairings are more daring, and the overall feel is distinctly 'editorial'.",
        image: "/portfoli2.webp",
        imageFit: "object-left"
    },
    {
        project: "Modern UI Portfolio",
        id: "04",
        category: "UI Design Website",
        layout: "Standard",
        slug: "modern-ui-portfolio",
        client: "Self",
        services: "UI Design, Frontend Development",
        year: "2025",
        liveUrl: "https://world-news-pi.vercel.app/",
        challenge: "Exploring the intersection of brutalism and modern interactivity. The challenge was to create a layout that feels raw and unpolished yet performs with silky smoothness on all devices.",
        solution: "This concept project explores extreme typography and 'anti-design' trends. It prioritizes visual impact over convention, using overlapping elements and marquee text to create energy. Under the hood, however, it remains strictly performant Next.js code, proving that experimental visuals don't have to sacrifice speed.",
        image: "/news.webp"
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
