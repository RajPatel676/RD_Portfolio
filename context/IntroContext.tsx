"use client";

import { createContext, useContext } from "react";

interface IntroContextType {
    introFinished: boolean;
    setIntroFinished: (finished: boolean) => void;
}

const IntroContext = createContext<IntroContextType | undefined>(undefined);

export function useIntro() {
    const context = useContext(IntroContext);
    if (context === undefined) {
        throw new Error("useIntro must be used within an IntroProvider");
    }
    return context;
}

export default IntroContext;
