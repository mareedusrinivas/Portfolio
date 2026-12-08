import React from 'react';
import Reveal from './Reveal';
import Typewriter from './Typewriter';
import TiltCard from './TiltCard';
import SplitText from './SplitText';
import ScrollStage from './ScrollStage';

const RESUME_HREF = encodeURI('./Srinivas Resume (Original Backup).pdf');

const quickLinks = [
    {
        label: 'Email Srinivas',
        href: 'mailto:srinivasmareedu2005@gmail.com',
        icon: 'fa-solid fa-at',
        external: false,
    },
    {
        label: 'GitHub',
        href: 'https://github.com/mareedusrinivas/',
        icon: 'fa-brands fa-github',
        external: true,
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/mareedu-srinivas-8a80872a5/',
        icon: 'fa-brands fa-linkedin-in',
        external: true,
    },
    {
        label: 'View Resume (PDF)',
        text: 'Resume',
        href: RESUME_HREF,
        icon: 'fa-solid fa-file-lines',
        external: true,
    },
];

const Hero = () => {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-16"
        >
            {/* Elevated charcoal-black left diagonal plane over pure black */}
            <div
                aria-hidden="true"
                className="hero-diagonal-panel pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        'linear-gradient(135deg, rgba(20, 14, 13, 0.94) 0%, rgba(14, 11, 11, 0.94) 58%, rgba(8, 7, 7, 0.94) 100%)',
                }}
            />

            {/* Diagonal reddish-orange accent seam (desktop) */}
            <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            >
                <defs>
                    <linearGradient id="diagonal-seam-desktop" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="rgba(255, 77, 26, 0.6)" />
                        <stop offset="50%" stopColor="rgba(255, 107, 61, 0.28)" />
                        <stop offset="100%" stopColor="rgba(220, 38, 38, 0.45)" />
                    </linearGradient>
                </defs>
                <line
                    x1="56"
                    y1="0"
                    x2="44"
                    y2="100"
                    stroke="url(#diagonal-seam-desktop)"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    className="hero-diagonal-seam"
                />
            </svg>

            {/* Diagonal accent seam (mobile/tablet) */}
            <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-0 h-full w-full lg:hidden"
            >
                <line
                    x1="0"
                    y1="60"
                    x2="100"
                    y2="54"
                    stroke="rgba(255, 77, 26, 0.4)"
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                    className="hero-diagonal-seam"
                />
            </svg>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 top-1/4 h-[30rem] w-[30rem] rounded-full bg-[#ff4d1a]/[0.06] blur-[130px]"
            ></div>

            <ScrollStage direction="right" className="w-full">
                <div className="container relative z-10 mx-auto max-w-6xl px-6">
                    <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12">
                        {/* Left side: clean typography + square social tiles */}
                        <div className="text-center lg:pr-10 lg:text-left">
                            <Reveal>
                                <p className="text-xl font-semibold tracking-tight text-zinc-300 sm:text-2xl">
                                    Hi, I am
                                </p>
                            </Reveal>

                            <Reveal delay={70}>
                                <h1
                                    aria-label="Srinivas Mareedu"
                                    className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[2.85rem] xl:text-[3.3rem]"
                                >
                                    <SplitText text="Srinivas" stagger={26} delay={90} />{' '}
                                    <span className="animated-gradient-text bg-gradient-to-r from-orange-400 via-[#ff4d1a] to-red-600 bg-clip-text text-transparent">
                                        Mareedu
                                    </span>
                                </h1>
                                <div className="mt-3 flex items-center justify-center gap-2 text-base font-semibold tracking-wide text-[#ff6b3d] sm:text-lg lg:justify-start">
                                    <span className="sr-only">Full Stack Developer</span>
                                    <span aria-hidden="true">
                                        <Typewriter phrases={['Full Stack Developer']} loop={false} />
                                    </span>
                                </div>
                            </Reveal>

                            <Reveal delay={140}>
                                <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base lg:mx-0">
                                    Engineering clean, reliable web applications end to end — pairing
                                    modern React interfaces with Python, Java, and database-backed
                                    architectures.
                                </p>
                            </Reveal>

                            <Reveal delay={210}>
                                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start">
                                    {quickLinks.map((item) => (
                                        <a
                                            key={item.label}
                                            href={item.href}
                                            aria-label={item.label}
                                            title={item.label}
                                            target={item.external ? '_blank' : undefined}
                                            rel={item.external ? 'noopener noreferrer' : undefined}
                                            className={`inline-flex h-12 items-center justify-center rounded-xl border border-white/10 bg-black/85 text-zinc-200 shadow-lg shadow-black/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4d1a]/65 hover:bg-[#ff4d1a]/15 hover:text-[#ff6b3d] hover:shadow-[0_10px_24px_-6px_rgba(255,77,26,0.35)] ${
                                                item.text
                                                    ? 'gap-2.5 px-4 text-sm font-semibold'
                                                    : 'w-12 text-lg'
                                            }`}
                                        >
                                            <i
                                                className={`${item.icon}${item.text ? ' text-base' : ''}`}
                                                aria-hidden="true"
                                            ></i>
                                            {item.text && <span>{item.text}</span>}
                                        </a>
                                    ))}
                                </div>
                            </Reveal>

                            <Reveal delay={280}>
                                <div className="mt-8 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
                                    <a
                                        href="#projects"
                                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#ff6b3d] transition-colors hover:text-[#ff8a63]"
                                    >
                                        View selected work
                                        <i
                                            className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1"
                                            aria-hidden="true"
                                        ></i>
                                    </a>
                                    <span className="h-1 w-1 rounded-full bg-zinc-600" aria-hidden="true"></span>
                                    <span className="inline-flex items-center gap-2 text-xs font-medium text-orange-300">
                                        <span className="relative flex h-2 w-2">
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d1a] opacity-65"></span>
                                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d1a]"></span>
                                        </span>
                                        Available for opportunities
                                    </span>
                                </div>
                            </Reveal>
                        </div>

                        {/* Right side: portrait on pure black plane */}
                        <Reveal
                            delay={180}
                            variant="zoom"
                            className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem] lg:ml-auto lg:mr-0 lg:max-w-[24.5rem]"
                        >
                            <div className="float-soft group relative">
                                <div
                                    aria-hidden="true"
                                    className="absolute -inset-5 rounded-[2.25rem] bg-gradient-to-tr from-[#ff4d1a]/15 via-transparent to-red-700/15 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                                ></div>
                                <div
                                    aria-hidden="true"
                                    className="absolute -right-3 -top-3 h-20 w-20 rounded-tr-[1.75rem] border-r-2 border-t-2 border-[#ff4d1a]/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                ></div>
                                <div
                                    aria-hidden="true"
                                    className="absolute -bottom-3 -left-3 h-20 w-20 rounded-bl-[1.75rem] border-b-2 border-l-2 border-[#ff4d1a]/50 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
                                ></div>

                                <TiltCard
                                    max={6}
                                    className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#090909] p-2 shadow-2xl shadow-black/90 transition-colors duration-300 hover:border-[#ff4d1a]/50"
                                >
                                    <div className="relative overflow-hidden rounded-[1.25rem]">
                                        <img
                                            src="./profile.jpg"
                                            alt="Portrait of Srinivas Mareedu"
                                            width="1000"
                                            height="1250"
                                            className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                                        ></div>
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute inset-0 rounded-[1.25rem] ring-1 ring-inset ring-white/10"
                                        ></div>
                                    </div>
                                </TiltCard>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </ScrollStage>

            <a
                href="#about"
                aria-label="Scroll to About section"
                className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-[#ff6b3d] sm:flex"
            >
                <span>Scroll</span>
                <span className="flex h-7 w-4 items-start justify-center rounded-full border border-white/20 p-1 transition-colors group-hover:border-[#ff4d1a]/60">
                    <span className="scroll-wheel h-1.5 w-1 rounded-full bg-[#ff4d1a]"></span>
                </span>
            </a>
        </section>
    );
};

export default Hero;
