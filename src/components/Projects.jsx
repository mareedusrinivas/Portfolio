import React from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TiltCard from './TiltCard';
import ScrollStage from './ScrollStage';

const projects = [
    {
        number: '01',
        title: 'Waystream',
        category: 'Travel platform UI',
        description: 'Travel landing page with destination search.',
        image: './Waystream.jpg',
        href: 'https://way-stream.vercel.app/index.html',
        tags: ['HTML5', 'CSS3', 'JavaScript'],
    },
    {
        number: '02',
        title: 'Todo List',
        category: 'Productivity web app',
        description: 'Task manager with add, filter, complete flows.',
        image: './TODO.jpg',
        href: 'https://todolist-lyart-kappa.vercel.app/',
        tags: ['HTML5', 'CSS3', 'JavaScript'],
    },
];

const Projects = () => {
    return (
        <section id="projects" className="relative border-t border-white/[0.06] pb-16 pt-10 sm:pt-12">
            <ScrollStage direction="right">
                <div className="container mx-auto max-w-6xl px-6">
                    <Reveal>
                        <SectionHeading
                            eyebrow="02 — Selected work"
                            title="Projects I've built"
                        />
                    </Reveal>

                    <div className="mt-8 grid gap-7 sm:mt-9 md:grid-cols-2">
                        {projects.map((project, index) => (
                            <Reveal
                                key={project.title}
                                delay={140 + index * 160}
                                variant={index % 2 === 0 ? 'turn-left' : 'turn-right'}
                            >
                                <TiltCard
                                    max={5}
                                    className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808] shadow-xl shadow-black/60 transition-all duration-300 hover:border-[#ff4d1a]/45 hover:shadow-[0_16px_44px_-12px_rgba(255,77,26,0.18)]"
                                >
                                    <article className="h-full">
                                        <a
                                            href={project.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block h-full"
                                            aria-label={`${project.title} — open live site`}
                                        >
                                            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.06]">
                                                <img
                                                    src={project.image}
                                                    alt={`${project.title} preview`}
                                                    loading="lazy"
                                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                                />
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-90"
                                                ></div>
                                                <span className="absolute left-4 top-4 rounded-md border border-white/10 bg-black/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-zinc-300 backdrop-blur transition-colors duration-300 group-hover:border-[#ff4d1a]/45 group-hover:text-orange-300">
                                                    {project.category}
                                                </span>
                                                <span className="absolute bottom-4 right-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-[#ff4d1a]/45 bg-black/90 px-3 py-1 text-xs font-medium text-[#ff6b3d] opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                    Live site
                                                    <i
                                                        className="fa-solid fa-arrow-up-right-from-square text-[10px]"
                                                        aria-hidden="true"
                                                    ></i>
                                                </span>
                                            </div>

                                            <div className="relative z-10 p-5 sm:p-6">
                                                <div className="flex items-start justify-between gap-4">
                                                    <div className="flex items-baseline gap-2.5">
                                                        <span className="font-mono text-xs font-semibold text-[#ff4d1a]">
                                                            {project.number}
                                                        </span>
                                                        <h3 className="text-xl font-semibold text-white transition-colors duration-200 group-hover:text-[#ff6b3d]">
                                                            {project.title}
                                                        </h3>
                                                    </div>
                                                    <i
                                                        className="fa-solid fa-arrow-up-right-from-square mt-1 text-xs text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff6b3d]"
                                                        aria-hidden="true"
                                                    ></i>
                                                </div>
                                                <p
                                                    title={project.description}
                                                    className="mt-3 truncate text-sm leading-relaxed text-zinc-400"
                                                >
                                                    {project.description}
                                                </p>
                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {project.tags.map((tag, tagIdx) => (
                                                        <span
                                                            key={tag}
                                                            style={{
                                                                '--fog-delay': `${280 + index * 160 + tagIdx * 70}ms`,
                                                            }}
                                                            className="fog-item rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors duration-200 group-hover:border-[#ff4d1a]/25 group-hover:text-zinc-200"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </a>
                                    </article>
                                </TiltCard>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={420}>
                        <div className="mt-8 text-center">
                            <a
                                href="https://github.com/mareedusrinivas/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#080808] px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#ff4d1a]/50 hover:bg-[#ff4d1a]/[0.1] hover:text-orange-300"
                            >
                                <i className="fa-brands fa-github text-base" aria-hidden="true"></i>
                                Explore more on GitHub
                                <i
                                    className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"
                                    aria-hidden="true"
                                ></i>
                            </a>
                        </div>
                    </Reveal>
                </div>
            </ScrollStage>
        </section>
    );
};

export default Projects;
