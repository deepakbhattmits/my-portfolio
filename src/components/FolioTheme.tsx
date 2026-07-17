'use client';

import { AboutSection } from "./AboutSection";
import { BlogSection } from "./BlogSection";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { ReviewSection } from "./ReviewSection";
import { ServiceSection } from "./ServiceSection";
import { WorkSection } from "./WorkSection";


export default function FolioTheme() {


    return (
        <div className="bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen antialiased">
            {/* HERO */}
            <HeroSection />

            {/* SERVICES */}
            <ServiceSection />

            {/*Work*/}
            <WorkSection />

            {/* ABOUT */}
            <AboutSection />

            {/* REVIEWS */}
            <ReviewSection />

            {/* BLOG */}
            <BlogSection />

            {/* CONTACT */}
            <ContactSection />
        </div>
    );
}
