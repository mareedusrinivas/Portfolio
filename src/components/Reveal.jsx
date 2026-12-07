import React, { useEffect, useRef, useState } from 'react';

const Reveal = ({ children, delay = 0, variant = 'up', className = '' }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

    useEffect(() => {
        const element = ref.current;
        if (!element || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            data-reveal={variant}
            style={{ transitionDelay: `${delay}ms` }}
            className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
        >
            {children}
        </div>
    );
};

export default Reveal;
