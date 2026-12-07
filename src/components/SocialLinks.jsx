import React from 'react';

const socials = [
    {
        label: 'GitHub',
        href: 'https://github.com/mareedusrinivas/',
        icon: 'fa-brands fa-github',
    },
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/mareedu-srinivas-8a80872a5/',
        icon: 'fa-brands fa-linkedin-in',
    },
    {
        label: 'Instagram',
        href: 'https://www.instagram.com/srinu_20_04/',
        icon: 'fa-brands fa-instagram',
    },
];

const SocialLinks = ({ size = 'md', className = '' }) => {
    const dimensions = size === 'sm' ? 'h-9 w-9 text-sm' : 'h-11 w-11 text-base';

    return (
        <div className={`flex items-center gap-3 ${className}`}>
            {socials.map((social) => (
                <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`${dimensions} inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#080808] text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#ff4d1a]/60 hover:bg-[#ff4d1a]/15 hover:text-[#ff6b3d] hover:shadow-[0_0_18px_rgba(255,77,26,0.3)]`}
                >
                    <i className={social.icon} aria-hidden="true"></i>
                </a>
            ))}
        </div>
    );
};

export default SocialLinks;
