import React from 'react';
import SplitText from './SplitText';

const SectionHeading = ({ eyebrow, title, description, align = 'center', className = '' }) => {
    const isCentered = align === 'center';

    return (
        <div className={`${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
            <span className={`inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#ff6b3d] ${isCentered ? 'justify-center' : ''}`}>
                <span className="section-line h-px w-8 bg-[#ff4d1a]/60" aria-hidden="true"></span>
                {eyebrow}
                {isCentered && <span className="section-line section-line-right h-px w-8 bg-[#ff4d1a]/60" aria-hidden="true"></span>}
            </span>
            <h2
                aria-label={title}
                className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
                <SplitText text={title} />
            </h2>
            {description && (
                <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionHeading;
