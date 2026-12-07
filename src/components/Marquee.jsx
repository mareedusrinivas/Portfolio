import React from 'react';

const technologies = [
    { name: 'React', icon: 'fa-brands fa-react' },
    { name: 'JavaScript (ES6+)', icon: 'fa-brands fa-js' },
    { name: 'Tailwind CSS', icon: 'fa-solid fa-wind' },
    { name: 'HTML5', icon: 'fa-brands fa-html5' },
    { name: 'CSS3', icon: 'fa-brands fa-css3-alt' },
    { name: 'Java', icon: 'fa-brands fa-java' },
    { name: 'Python', icon: 'fa-brands fa-python' },
    { name: 'FastAPI', icon: 'fa-solid fa-bolt' },
    { name: 'MySQL', icon: 'fa-solid fa-database' },
    { name: 'MongoDB', icon: 'fa-solid fa-leaf' },
];

const Marquee = () => {
    return (
        <div
            aria-label="Core technologies"
            className="marquee relative z-10 border-y border-white/[0.06] bg-white/[0.015] py-4 backdrop-blur-sm"
        >
            <div className="marquee-track">
                {[...technologies, ...technologies].map((technology, index) => (
                    <span
                        key={`${technology.name}-${index}`}
                        className="marquee-item rounded-full border border-white/[0.07] bg-white/[0.025] px-4 py-1.5 hover:border-[#ff4d1a]/50 hover:bg-[#ff4d1a]/[0.08]"
                    >
                        <span className="marquee-dot" aria-hidden="true"></span>
                        <i className={`${technology.icon} text-[#ff6b3d]/80`} aria-hidden="true"></i>
                        <span>{technology.name}</span>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Marquee;
