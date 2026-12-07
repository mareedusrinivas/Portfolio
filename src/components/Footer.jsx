import React from 'react';
import SocialLinks from './SocialLinks';

const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
];

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative z-10 border-t border-white/[0.06] bg-black">
            <div className="container mx-auto max-w-6xl px-6 py-12">
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
                    <div className="text-center md:text-left">
                        <a
                            href="#home"
                            className="text-xl font-bold tracking-tight text-white transition-colors hover:text-[#ff6b3d]"
                        >
                            Srinivas<span className="text-[#ff4d1a]">.</span>
                        </a>
                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-500">
                            Full stack developer building clean, reliable web applications.
                        </p>
                    </div>

                    <nav aria-label="Footer">
                        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-zinc-400">
                            {links.map((link) => (
                                <li key={link.id}>
                                    <a
                                        href={`#${link.id}`}
                                        className="transition-colors hover:text-[#ff6b3d]"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <SocialLinks size="sm" />
                </div>

                <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-600 sm:flex-row">
                    <p>© {currentYear} Srinivas Mareedu. All rights reserved.</p>
                    <p>Built with React, Vite &amp; Tailwind CSS</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
