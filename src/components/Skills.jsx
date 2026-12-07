import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';
import ScrollStage from './ScrollStage';

const groups = [
    {
        number: '01',
        icon: 'fa-solid fa-code',
        title: 'Frontend',
        description: 'Client-side engineering',
        items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS'],
    },
    {
        number: '02',
        icon: 'fa-solid fa-server',
        title: 'Backend',
        description: 'APIs & server logic',
        items: ['Java', 'Python', 'FastAPI', 'API integration', 'CRUD operations'],
    },
    {
        number: '03',
        icon: 'fa-solid fa-database',
        title: 'Databases',
        description: 'Persistence & modeling',
        items: ['MySQL', 'MongoDB', 'Database connectivity'],
    },
];

const variants = ['turn-left', 'up', 'turn-right'];

const Skills = () => {
    return (
        <section id="skills" className="relative border-t border-white/[0.06] py-24">
            <ScrollStage direction="left">
                <div className="container mx-auto max-w-6xl px-6">
                    <Reveal>
                        <SectionHeading
                            eyebrow="03 — Capabilities"
                            title="Skills & technologies"
                            description="Core technologies I use to architect responsive interfaces, backend services, and reliable data layers."
                        />
                    </Reveal>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {groups.map((group, index) => (
                            <Reveal
                                key={group.title}
                                delay={120 + index * 140}
                                variant={variants[index]}
                            >
                                <TiltCard
                                    max={5}
                                    className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808] p-7 shadow-xl shadow-black/60 transition-all duration-300 hover:border-[#ff4d1a]/45 hover:shadow-[0_14px_38px_-12px_rgba(255,77,26,0.16)]"
                                >
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff4d1a]/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                    ></div>

                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#ff4d1a]/30 bg-[#ff4d1a]/[0.08] text-[#ff6b3d] transition-all duration-300 group-hover:scale-105 group-hover:border-[#ff4d1a]/55 group-hover:bg-[#ff4d1a]/15">
                                                    <i className={group.icon} aria-hidden="true"></i>
                                                </span>
                                                <div>
                                                    <h3 className="text-base font-semibold text-white transition-colors group-hover:text-orange-300">
                                                        {group.title}
                                                    </h3>
                                                    <p className="text-xs text-zinc-500">{group.description}</p>
                                                </div>
                                            </div>
                                            <span className="font-mono text-xs font-medium text-zinc-600 transition-colors group-hover:text-[#ff6b3d]/80">
                                                {group.number}
                                            </span>
                                        </div>

                                        <ul className="mt-6 divide-y divide-white/[0.05]">
                                            {group.items.map((item, itemIdx) => (
                                                <li
                                                    key={item}
                                                    style={{
                                                        '--fog-delay': `${220 + index * 140 + itemIdx * 80}ms`,
                                                    }}
                                                    className="fog-item group/item -mx-2 flex items-center justify-between rounded-md px-2 py-2.5 text-sm text-zinc-300 transition-all duration-200 hover:bg-white/[0.04] hover:pl-3 hover:text-orange-300"
                                                >
                                                    <span>{item}</span>
                                                    <i
                                                        className="fa-solid fa-check text-[10px] text-[#ff4d1a]/70 transition-transform duration-200 group-hover/item:scale-125 group-hover/item:text-[#ff6b3d]"
                                                        aria-hidden="true"
                                                    ></i>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </TiltCard>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </ScrollStage>
        </section>
    );
};

export default Skills;
