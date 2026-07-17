// components/UsersList.tsx
"use client";
import React, { useState, useEffect } from 'react';
import { useDebounce } from '../hooks/useDebounce';

// Define the shape of our User data
interface User {
    id: number;
    username: string;
    email: string;
}
export function UserList({ user }: { user: User }) {
    return <li
        key={user.id}
        className="rounded-md border border-gray-100 bg-gray-50 p-3 shadow-sm hover:bg-gray-100/70 transition-colors"

    >
        <strong className="text-base font-semibold text-gray-800 block">
            {user.username}
        </strong>
        <div className="text-sm text-gray-500 mt-0.5">
            {user.email}
        </div>
    </li>
}
export default function SearchComponent() {
    const [users, setUsers] = useState<User[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Debounce the input text value by 500ms
    const debouncedSearchTerm = useDebounce<string>(searchTerm, 800);

    // Sync effect handles both the immediate full load and later debounced queries
    useEffect(() => {
        // 1. Create a fresh AbortController instance for this specific execution
        const controller = new AbortController();
        const { signal } = controller;
        const fetchUsers = async () => {
            setIsLoading(true);
            setError(null);

            try {
                // Switch URLs or attach dynamic parameters depending on whether a search query exists
                const baseUrl = 'https://dummyjson.com/users';
                const url = debouncedSearchTerm
                    ? `${baseUrl}/search?q=${encodeURIComponent(debouncedSearchTerm)}`
                    : baseUrl;

                const response = await fetch(url, { signal });
                if (!response.ok) throw new Error('Failed to retrieve system user logs.');

                const data = await response.json();
                setUsers(data.users);
            } catch (err) {
                // 3. Catch the abort event and ignore it so it doesn't flash an error on screen
                if (err instanceof Error && err.name === 'AbortError') {
                    console.log(`Fetch aborted successfully for term: "${debouncedSearchTerm}"`);
                    return;
                }
                setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
            } finally {
                // Only turn off loading states if this specific query wasn't aborted
                if (!signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        fetchUsers();
        // 4. Return the cleanup mechanism. If debouncedSearchTerm changes while a request 
        // is actively flying, React fires this cleanup, aborting the active network stream.
        return () => {
            controller.abort();
        };
    }, [debouncedSearchTerm]); // Triggers instantly on mount (""), then waits 500ms after typing stops

    return (
        <div className="bg-zinc-900 dark:bg-zinc-800 rounded-3xl p-10 md:p-16 relative overflow-hidden mx-auto my-5 max-w-[600px] font-sans px-4">
            <p className="reveal d1 font-display font-bold text-2xl md:text-2xl text-white leading-tight mb-5 in">
                Team Members Directory
            </p>

            <div className="mb-5">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3.5 py-2.5 text-base text-white shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                />
            </div>

            {isLoading && (
                <p className="text-gray-500 italic animate-pulse">
                    Loading data grid...
                </p>
            )}

            {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
                    <span className="font-semibold">Error:</span> {error}
                </p>
            )}
            {/* Dynamic Results Feed */}
            {!isLoading && !error && (
                <ul className="space-y-2 p-0 list-none">
                    {users.length > 0 ? (
                        users.map((user: User) => (
                            <UserList key={user.id} user={user} />
                        ))
                    ) : (
                        <p className="text-sm text-gray-400 text-center py-6">
                            No active users found matching your search.
                        </p>)}
                </ul>
            )}
        </div>
    );
}
