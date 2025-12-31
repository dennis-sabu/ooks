"use client";

export default function PersonSchema() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Dennis Sabu",
        "givenName": "Dennis",
        "familyName": "Sabu",
        "url": "https://dennissabu.pages.dev",
        "image": "https://dennissabu.pages.dev/prof.png",
        "jobTitle": ["Web Developer", "App Developer", "UI/UX Designer", "Software Engineer"],
        "description": "Web & App Developer, UI/UX Designer, and Electronics & Computer Engineering student from Idukki, Kerala. Building modern digital experiences with Next.js, React, Flutter, and Three.js.",
        "alumniOf": {
            "@type": "EducationalOrganization",
            "name": "Engineering College"
        },
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Idukki",
            "addressRegion": "Kerala",
            "addressCountry": "IN"
        },
        "email": "dennissabu412@gmail.com",
        "telephone": "+919074578332",
        "sameAs": [
            "https://www.linkedin.com/in/dennis-sabu-0916a3326/",
            "https://github.com/dennis-sabu",
            "https://instagram.com/dennis_sabu"
        ],
        "knowsAbout": [
            "Web Development",
            "App Development",
            "UI/UX Design",
            "Next.js",
            "React",
            "Flutter",
            "Three.js",
            "WebGL",
            "GSAP",
            "Node.js",
            "Python",
            "TypeScript",
            "JavaScript",
            "System Architecture",
            "Database Design",
            "Digital Art",
            "Shader Programming"
        ],
        "knowsLanguage": [
            {
                "@type": "Language",
                "name": "English"
            },
            {
                "@type": "Language",
                "name": "Malayalam"
            }
        ],
        "workExample": [
            {
                "@type": "CreativeWork",
                "name": "KeepUp - Task Management App",
                "url": "https://dennissabu.pages.dev/case-study/keepup"
            },
            {
                "@type": "CreativeWork",
                "name": "MediLink - Healthcare Platform",
                "url": "https://dennissabu.pages.dev/case-study/medilink"
            },
            {
                "@type": "CreativeWork",
                "name": "NoteBin - Notes Sharing Platform",
                "url": "https://dennissabu.pages.dev/case-study/notebin"
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
