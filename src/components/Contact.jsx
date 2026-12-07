import React, { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import SocialLinks from './SocialLinks';
import TiltCard from './TiltCard';
import ScrollStage from './ScrollStage';

const EMAIL = 'srinivasmareedu2005@gmail.com';

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const timer = useRef(null);

    useEffect(() => () => clearTimeout(timer.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            clearTimeout(timer.current);
            timer.current = setTimeout(() => setCopied(false), 2500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section id="contact" className="relative border-t border-white/[0.06] py-24">
            <ScrollStage direction="right">
                <div className="container mx-auto max-w-4xl px-6">
                    <Reveal>
                        <SectionHeading
                            align="center"
                            eyebrow="04 — Contact"
                            title="Let's build something together"
                            description="Open to full stack engineering roles, product builds, and technical collaborations. Reach out directly below."
                        />
                    </Reveal>

                    <div className="mt-12 grid gap-4 sm:grid-cols-2">
                        <Reveal delay={150} variant="turn-left">
                            <TiltCard
                                max={5}
                                className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808] transition-colors duration-300 hover:border-[#ff4d1a]/45"
                            >
                                <div className="relative z-10 flex h-full items-center justify-between gap-3 p-5">
                                    <a
                                        href={`mailto:${EMAIL}`}
                                        className="flex min-w-0 flex-1 items-center gap-4"
                                    >
                                        <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-[#ff4d1a]/30 bg-[#ff4d1a]/[0.08] text-[#ff6b3d] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#ff4d1a]/15">
                                            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                                                Email
                                            </span>
                                            <span className="block truncate text-sm font-medium text-zinc-200 transition-colors group-hover:text-[#ff6b3d]">
                                                {EMAIL}
                                            </span>
                                        </span>
                                    </a>

                                    <button
                                        type="button"
                                        onClick={copyEmail}
                                        aria-label={copied ? 'Email copied' : 'Copy email address'}
                                        title={copied ? 'Copied' : 'Copy email'}
                                        className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-xs text-zinc-400 transition-all duration-200 hover:border-[#ff4d1a]/55 hover:bg-[#ff4d1a]/10 hover:text-[#ff6b3d]"
                                    >
                                        <i
                                            className={`fa-${copied ? 'solid fa-check text-[#ff6b3d]' : 'regular fa-copy'}`}
                                            aria-hidden="true"
                                        ></i>
                                    </button>
                                </div>
                            </TiltCard>
                        </Reveal>

                        <Reveal delay={300} variant="turn-right">
                            <TiltCard
                                max={5}
                                className="group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808] transition-colors duration-300 hover:border-[#ff4d1a]/45"
                            >
                                <div className="relative z-10 flex h-full items-center gap-4 p-5">
                                    <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-[#ff4d1a]/30 bg-[#ff4d1a]/[0.08] text-[#ff6b3d] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#ff4d1a]/15">
                                        <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                                    </span>
                                    <div>
                                        <span className="block text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                                            Location
                                        </span>
                                        <span className="text-sm font-medium text-zinc-200">
                                            Hyderabad, India
                                        </span>
                                    </div>
                                </div>
                            </TiltCard>
                        </Reveal>
                    </div>

                    <Reveal delay={440}>
                        <div className="mt-10 flex flex-col items-center">
                            <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-500">
                                Connect
                            </p>
                            <SocialLinks className="mt-4 justify-center" />
                            <p
                                role="status"
                                aria-live="polite"
                                className="mt-3 min-h-[1.25rem] text-xs text-orange-300"
                            >
                                {copied ? 'Email address copied to clipboard.' : ''}
                            </p>
                        </div>
                    </Reveal>
                </div>
            </ScrollStage>
        </section>
    );
};

export default Contact;
