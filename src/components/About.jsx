import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';
import ScrollStage from './ScrollStage';

const highlights = [
    {
        icon: 'fa-solid fa-layer-group',
        title: 'Frontend architecture',
        text: 'Responsive React and Tailwind CSS interfaces built for clarity.',
    },
    {
        icon: 'fa-solid fa-server',
        title: 'Backend & APIs',
        text: 'RESTful services and CRUD logic with Java, Python, and FastAPI.',
    },
    {
        icon: 'fa-solid fa-database',
        title: 'Data & persistence',
        text: 'Reliable data modeling and queries with MySQL and MongoDB.',
    },
];

const facts = [
    { label: 'Role', value: 'Full Stack Developer' },
    { label: 'Location', value: 'Hyderabad, India' },
    { label: 'Core stack', value: 'React · Python · Java · SQL' },
    { label: 'Availability', value: 'Open to opportunities', live: true },
];

const toolkit = [
    'React',
    'JavaScript',
    'Tailwind CSS',
    'HTML5',
    'CSS3',
    'Java',
    'Python',
    'FastAPI',
    'MySQL',
    'MongoDB',
];

const About = () => {
    return (
        <section id="about" className="relative border-t border-white/[0.06] pb-20 pt-14 sm:pt-16">
            <ScrollStage direction="left">
                <div className="container mx-auto max-w-6xl px-6">
                    <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                        <div>
                            <Reveal>
                                <SectionHeading
                                    align="left"
                                    eyebrow="01 — About"
                                    title="Engineering clarity across the stack"
                                />
                            </Reveal>

                            <Reveal delay={140}>
                                <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                                    Full stack developer based in Hyderabad, India, building fast,
                                    maintainable web applications from React interfaces to Python,
                                    Java, and SQL/NoSQL backends.
                                </p>
                            </Reveal>

                            <div className="mt-6 space-y-2.5">
                                {highlights.map((item, index) => (
                                    <Reveal
                                        key={item.title}
                                        delay={240 + index * 130}
                                        variant="turn-left"
                                    >
                                        <div className="group -mx-3 flex gap-4 rounded-xl border border-transparent p-2.5 transition-all duration-300 hover:border-white/[0.08] hover:bg-white/[0.025]">
                                            <span className="mt-0.5 inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-[#ff4d1a]/30 bg-[#ff4d1a]/[0.08] text-[#ff6b3d] transition-all duration-300 group-hover:scale-105 group-hover:border-[#ff4d1a]/55 group-hover:bg-[#ff4d1a]/15">
                                                <i className={item.icon} aria-hidden="true"></i>
                                            </span>
                                            <div>
                                                <h3 className="text-base font-semibold text-white transition-colors duration-200 group-hover:text-orange-300">
                                                    {item.title}
                                                </h3>
                                                <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                                                    {item.text}
                                                </p>
                                            </div>
                                        </div>
                                    </Reveal>
                                ))}
                            </div>
                        </div>

                        <Reveal delay={200} variant="turn-right" className="lg:self-start">
                            <TiltCard
                                max={5}
                                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808] p-7 shadow-2xl shadow-black/60 transition-colors duration-300 hover:border-[#ff4d1a]/40 sm:p-8"
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff4d1a]/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                                ></div>

                                <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                                    Profile overview
                                </h3>

                                <dl className="mt-6 space-y-4">
                                    {facts.map((fact, idx) => (
                                        <div
                                            key={fact.label}
                                            style={{ '--fog-delay': `${280 + idx * 90}ms` }}
                                            className="fog-item flex items-baseline justify-between gap-6 border-b border-white/[0.05] pb-4 last:border-none last:pb-0"
                                        >
                                            <dt className="text-sm text-zinc-500">{fact.label}</dt>
                                            <dd className="inline-flex items-center gap-2 text-right text-sm font-medium text-zinc-200">
                                                {fact.live && (
                                                    <span className="relative flex h-2 w-2" aria-hidden="true">
                                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d1a] opacity-65"></span>
                                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d1a]"></span>
                                                    </span>
                                                )}
                                                {fact.value}
                                            </dd>
                                        </div>
                                    ))}
                                </dl>

                                <div className="mt-7 border-t border-white/[0.07] pt-6">
                                    <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500">
                                        Core toolkit
                                    </h4>
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {toolkit.map((item, idx) => (
                                            <span
                                                key={item}
                                                style={{ '--fog-delay': `${620 + idx * 45}ms` }}
                                                className="fog-item rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ff4d1a]/50 hover:bg-[#ff4d1a]/10 hover:text-orange-300"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </TiltCard>
                        </Reveal>
                    </div>
                </div>
            </ScrollStage>
        </section>
    );
};

export default About;
