import { useTranslations } from 'next-intl';
import ThemePage from '@/src/components/ThemePage';

export default function IndexPage() {
    const t = useTranslations('IndexPage');

    return (
        <main className="max-w-4xl mx-auto space-y-6">
            <ThemePage />
        </main>
    );
}
