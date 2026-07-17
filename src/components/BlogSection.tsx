'use client';
export function BlogSection() {

    return (
        <section id="blog" className="py-24 bg-zinc-50 dark:bg-zinc-900/40">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
                    <div>
                        <p className="reveal text-xs font-medium text-accent tracking-widest uppercase mb-3">Thoughts</p>
                        <h2 className="reveal d1 font-display font-bold text-4xl md:text-5xl text-zinc-900 dark:text-white">From the blog</h2>
                    </div>
                    <a href="#contact" className="reveal d1 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-accent transition-colors self-start sm:self-auto nl">Contact me →</a>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <article className="reveal d1 card-h group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent">
                        <div className="p-8">
                            <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">UI/UX Design</div>
                            <h3 className="font-display font-bold text-2xl text-zinc-900 dark:text-white mb-4">Designing interfaces that feel effortless and polished</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">A practical guide for building clean, accessible experiences with motion, typography, and responsive layout systems.</p>
                            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                                <span>June 2026</span>
                                <span>5 min read</span>
                            </div>
                        </div>
                    </article>

                    <article className="reveal d2 card-h group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 hover:border-accent">
                        <div className="p-8">
                            <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">Frontend</div>
                            <h3 className="font-display font-bold text-2xl text-zinc-900 dark:text-white mb-4">Why performance matters more than visual polish</h3>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">How efficient code, fast loading, and clear UX combine to make a brand feel reliable and premium.</p>
                            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                                <span>May 2026</span>
                                <span>6 min read</span>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    )
}