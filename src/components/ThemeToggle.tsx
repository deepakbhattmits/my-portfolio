
"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const t = useTranslations("ThemeSwitcher");
    const [mounted, setMounted] = React.useState(false);

    // Prevents SSR mismatch by waiting until component mounts on client
    React.useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="w-9 h-9" />; // Blank structural placeholder
    }
    const handleChangeTheme = () => { setTheme(theme === "dark" ? "light" : "dark") }
    return (
        <button
            onClick={handleChangeTheme}
            className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            aria-label={theme === "dark" ? t("switchToLight") : t("switchToDark")}
        >
            {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-500" />
            ) : (
                <Moon className="h-5 w-5 text-slate-700" />
            )}
        </button>
    );
}
