import React, { useRef } from 'react';

const TiltCard = ({ children, className = '', max = 5 }) => {
    const ref = useRef(null);

    const handleMove = (event) => {
        const element = ref.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        element.style.setProperty('--rx', `${(0.5 - y) * max}deg`);
        element.style.setProperty('--ry', `${(x - 0.5) * max}deg`);
        element.style.setProperty('--mx', `${x * 100}%`);
        element.style.setProperty('--my', `${y * 100}%`);
    };

    const reset = () => {
        const element = ref.current;
        if (!element) return;

        element.style.setProperty('--rx', '0deg');
        element.style.setProperty('--ry', '0deg');
    };

    return (
        <div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            className={`tilt-card ${className}`}
        >
            {children}
            <div className="tilt-glow" aria-hidden="true"></div>
        </div>
    );
};

export default TiltCard;
