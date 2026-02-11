"use client";

import { useState } from "react";
import FloatingButton from "./FloatingButton";
import FullScreenMenu from "./FullScreenMenu";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <FloatingButton isOpen={isOpen} toggleMenu={() => setIsOpen(!isOpen)} />
            <FullScreenMenu isOpen={isOpen} closeMenu={() => setIsOpen(false)} />
        </>
    );
}
