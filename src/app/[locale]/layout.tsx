import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { ThemeProvider } from '../../components/ThemeProvider';
import { Navbar } from '@/src/components/Navbar';

interface LayoutProps {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}


export default async function LocaleLayout({ children, params }: LayoutProps) {
    const { locale } = await params;
    const messages = await getMessages();

    return (
        <NextIntlClientProvider messages={messages} locale={locale}>
            <ThemeProvider>
                <Navbar />
                {children}
            </ThemeProvider>
        </NextIntlClientProvider>
    );
}
