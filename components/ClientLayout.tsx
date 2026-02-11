"use client";

import { useState } from "react";
import IntroAnimation from "./IntroAnimation";
import Navigation from "./navigation/Navigation";
import { useScrollLock } from "@/hooks/useScrollLock";
import IntroContext from "@/context/IntroContext";

import CustomCursor from "@/components/ui/CustomCursor";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const [introFinished, setIntroFinished] = useState(false);

    // Lock scroll while intro is playing (introFinished is false)
    useScrollLock(!introFinished);

    return (
        <IntroContext.Provider value={{ introFinished, setIntroFinished }}>
            <CustomCursor />
            {!introFinished && (
                <IntroAnimation onComplete={() => setIntroFinished(true)} />
            )}
            <Navigation />
            {children}
        </IntroContext.Provider>
    );
}
