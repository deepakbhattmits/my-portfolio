import { useTranslations } from 'next-intl';
import { ThemeToggle } from '../../components/ThemeToggle';
import { LanguageSelect } from '../../components/LanguageSelect';
import FolioTheme from '@/src/components/FolioTheme';

export default function IndexPage() {
    const t = useTranslations('IndexPage');

    return (
        <main className="max-w-4xl mx-auto space-y-6">
            <FolioTheme />
        </main>
    );
}
