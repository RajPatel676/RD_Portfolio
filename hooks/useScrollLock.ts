"use client";

import { useRef, useLayoutEffect } from 'react';

export function useScrollLock(lock: boolean) {
    // Use a ref to store the original overflow style
    const originalStyle = useRef<string>('');

    useLayoutEffect(() => {
        if (lock) {
            // Save original style before locking
            originalStyle.current = window.getComputedStyle(document.body).overflow;
            // Lock scroll
            document.body.style.overflow = 'hidden';
        } else {
            // Force unlock
            document.body.style.overflow = '';
        }

        return () => {
            // Restore original style when unlocked or unmounted
            if (lock) {
                // If unmounting while locked, restore.
                // But if lock changed to false, the above else block handled it.
                // This cleanup runs before the effect re-runs with new lock value.

                // Actually, if we just set it to empty string on unlock, we are safe.
                document.body.style.overflow = '';
            }
        };
    }, [lock]);
}
