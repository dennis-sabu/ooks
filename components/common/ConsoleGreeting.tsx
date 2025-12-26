"use client";

import { useEffect } from "react";

const ConsoleGreeting = () => {
    useEffect(() => {
        // Standard Self-XSS Warning
        const titleStyle = [
            "color: #ef4444", // Red
            "font-size: 60px",
            "font-weight: 700",
            "text-shadow: 2px 2px 0px #000",
        ].join(";");

        const bodyStyle = [
            "font-size: 20px",
            "font-family: sans-serif",
            "line-height: 1.5",
        ].join(";");

        const warningText = "Using this console may allow attackers to impersonate you and steal your information using an attack called Self-XSS.\nDo not enter or paste any code that you do not understand.";

        console.clear();
        console.log("%cYO! ENTHA EVADE PARIPADI!", titleStyle);
        console.log(`%c${warningText}`, bodyStyle);
    }, []);

    return null;
};

export default ConsoleGreeting;
