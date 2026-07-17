// hooks/useDebounce.ts
import { useState, useEffect } from 'react';

/**
 * A custom hook to debounce any rapid state changes (like search inputs).
 * @param value The reactive state value to debounce.
 * @param delay The timeout duration in milliseconds (defaults to 500ms).
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);

    useEffect(() => {
        // 1. Set up a timer to update the value after the specified delay
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        // 2. Clean up the timer if the value changes before the delay finishes.
        // This cancels the previous pending execution.
        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}
