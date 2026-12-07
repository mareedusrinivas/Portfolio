import React, { useEffect, useState } from 'react';

const links = [
    { id: 'about', label: 'About me' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
];

const allSections = ['home', 'about', 'projects', 'skills', 'contact'];

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 16);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sections = allSections
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        if (!sections.length || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: '-25% 0px -65% 0px', threshold: 0 }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'border-b border-white/[0.08] bg-black/90 py-3.5 shadow-lg shadow-black/60 backdrop-blur-xl'
                    : 'border-b border-transparent bg-transparent py-6'
            }`}
        >
            <div className="container mx-auto max-w-6xl px-6">
                <nav className="flex items-center justify-between" aria-label="Primary">
                    <a
                        href="#home"
                        onClick={closeMenu}
                        aria-label="Srinivas Mareedu — Home"
                        className="group inline-flex items-center gap-2.5 text-white transition-transform duration-300 hover:scale-105"
                    >
                        <svg
                            width="36"
                            height="36"
                            viewBox="0 0 40 40"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            className="text-white transition-colors duration-300 group-hover:text-[#ff6b3d]"
                        >
                            <path
                                d="M20 3L35 11.5V28.5L20 37L5 28.5V11.5L20 3Z"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M25.5 14.5H16.5C15.12 14.5 14 15.62 14 17C14 18.38 15.12 19.5 16.5 19.5H23.5C24.88 19.5 26 20.62 26 22C26 23.38 24.88 24.5 23.5 24.5H14.5"
                                stroke="#ff4d1a"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="hidden text-sm font-semibold tracking-tight text-zinc-200 transition-colors group-hover:text-white sm:inline">
                            Srinivas<span className="text-[#ff4d1a]">.</span>
                        </span>
                    </a>

                    <div className="flex items-center gap-3 lg:gap-4">
                        <ul className="hidden items-center gap-1 md:flex">
                            {links.map((link) => {
                                const isActive = activeSection === link.id;
                                return (
                                    <li key={link.id}>
                                        <a
                                            href={`#${link.id}`}
                                            aria-current={isActive ? 'page' : undefined}
                                            className={`relative rounded-lg px-2.5 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-200 lg:px-3 ${
                                                isActive
                                                    ? 'text-white'
                                                    : 'text-zinc-300 hover:text-[#ff6b3d]'
                                            }`}
                                        >
                                            {link.label}
                                            <span
                                                className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-[#ff4d1a] shadow-[0_0_8px_rgba(255,77,26,0.85)] transition-transform duration-300 lg:inset-x-3 ${
                                                    isActive ? 'scale-x-100' : 'scale-x-0'
                                                }`}
                                            ></span>
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>

                        <a
                            href="#contact"
                            className="btn-shine hidden rounded-full bg-[#ff4d1a] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black shadow-lg shadow-[#ff4d1a]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff6233] hover:shadow-[#ff4d1a]/40 sm:inline-flex"
                        >
                            Contact me
                        </a>

                        <button
                            type="button"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/80 text-lg text-zinc-200 backdrop-blur transition-all duration-200 hover:border-[#ff4d1a]/60 hover:text-[#ff6b3d] active:scale-95 md:hidden"
                            onClick={() => setIsMenuOpen((open) => !open)}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                        >
                            <i
                                className={`fa-solid transition-transform duration-300 ${
                                    isMenuOpen ? 'fa-xmark rotate-90' : 'fa-bars rotate-0'
                                }`}
                                aria-hidden="true"
                            ></i>
                        </button>
                    </div>
                </nav>
            </div>

            <div
                id="mobile-menu"
                className={`overflow-hidden border-white/[0.06] bg-black/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
                    isMenuOpen ? 'mt-3 max-h-96 border-t opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <ul className="flex flex-col px-6 py-4">
                    {[...links, { id: 'contact', label: 'Contact me' }].map((link) => (
                        <li key={link.id}>
                            <a
                                href={`#${link.id}`}
                                onClick={closeMenu}
                                className={`block border-b border-white/[0.04] py-3 text-base font-medium transition-all duration-200 last:border-none hover:pl-2 ${
                                    activeSection === link.id ? 'text-[#ff6b3d]' : 'text-zinc-300'
                                }`}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </header>
    );
};

export default Header;
