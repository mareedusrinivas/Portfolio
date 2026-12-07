import React, { useEffect, useRef } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const ScrollStage = ({ children, direction = 'left', className = '' }) => {
    const stageRef = useRef(null);

    useEffect(() => {
        const stage = stageRef.current;
        if (!stage) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return undefined;

        const host = stage.parentElement || stage;
        let frameId = null;

        const update = () => {
            frameId = null;
            const rect = host.getBoundingClientRect();
            const vh = window.innerHeight || 800;
            const docHeight = document.documentElement.scrollHeight;
            const distFromBottom = docHeight - (window.scrollY + vh);
            const bottomEase = clamp(1 - distFromBottom / 160, 0, 1);

            const enterRaw = clamp((rect.top - vh * 0.42) / (vh * 0.56), 0, 1);
            const enter = enterRaw * (1 - bottomEase);
            const exitThreshold = Math.min(vh * 0.4, rect.height * 0.5);
            const exit =
                rect.top < 0 ? clamp((exitThreshold - rect.bottom) / (vh * 0.48), 0, 1) : 0;

            const sign = direction === 'left' ? 1 : -1;

            if (enter <= 0.002 && exit <= 0.002) {
                stage.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg) scale(1)';
                stage.style.opacity = '1';
                return;
            }

            if (enter > exit) {
                const rx = (-6.5 * enter).toFixed(2);
                const ry = (5.5 * sign * enter).toFixed(2);
                const ty = (26 * enter).toFixed(1);
                const scale = (1 - 0.042 * enter).toFixed(4);
                const opacity = (1 - 0.65 * enter).toFixed(3);

                stage.style.transform = `perspective(1400px) translate3d(0, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
                stage.style.opacity = opacity;
            } else {
                const rx = (5 * exit).toFixed(2);
                const ry = (-4.5 * sign * exit).toFixed(2);
                const ty = (-18 * exit).toFixed(1);
                const scale = (1 - 0.038 * exit).toFixed(4);
                const opacity = (1 - 0.55 * exit).toFixed(3);

                stage.style.transform = `perspective(1400px) translate3d(0, ${ty}px, 0) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
                stage.style.opacity = opacity;
            }
        };

        const schedule = () => {
            if (!frameId) frameId = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);

        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            if (frameId) cancelAnimationFrame(frameId);
        };
    }, [direction]);

    return (
        <div ref={stageRef} className={`scroll-turn-stage ${className}`}>
            {children}
        </div>
    );
};

export default ScrollStage;
