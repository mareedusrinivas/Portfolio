import React, { useEffect, useRef } from 'react';

const Fog = () => {
    const layerRef = useRef(null);
    const veilRef = useRef(null);

    useEffect(() => {
        const layer = layerRef.current;
        const veil = veilRef.current;
        if (!layer) return undefined;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return undefined;

        let frame = null;
        let pointerX = 0;
        let pointerY = 0;
        let lastScrollY = window.scrollY;
        let currentScrollY = window.scrollY;
        let mistBoost = 0;

        const animate = () => {
            const targetScroll = window.scrollY;
            const delta = Math.abs(targetScroll - lastScrollY);
            lastScrollY = targetScroll;

            currentScrollY += (targetScroll - currentScrollY) * 0.12;
            const targetMist = Math.min(0.32, delta * 0.008);
            mistBoost += (targetMist - mistBoost) * 0.1;

            const scrollOffset = -currentScrollY * 0.045;
            const turnAngle = Math.sin(currentScrollY * 0.0022) * 2.2;

            layer.style.transform = `translate3d(${pointerX}px, ${scrollOffset + pointerY}px, 0) rotate(${turnAngle.toFixed(3)}deg)`;

            if (veil) {
                veil.style.opacity = (0.06 + mistBoost).toFixed(3);
            }

            if (Math.abs(targetScroll - currentScrollY) > 0.4 || mistBoost > 0.005) {
                frame = requestAnimationFrame(animate);
            } else {
                frame = null;
            }
        };

        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(animate);
        };

        const onPointerMove = (event) => {
            const nx = event.clientX / window.innerWidth - 0.5;
            const ny = event.clientY / window.innerHeight - 0.5;
            pointerX = -nx * 26;
            pointerY = -ny * 20;
            schedule();
        };

        schedule();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('pointermove', onPointerMove, { passive: true });

        return () => {
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('pointermove', onPointerMove);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <>
            <div ref={layerRef} className="fog-layer" aria-hidden="true">
                <span className="fog-cloud fog-cloud-1"></span>
                <span className="fog-cloud fog-cloud-2"></span>
                <span className="fog-cloud fog-cloud-3"></span>
                <span className="fog-cloud fog-cloud-4"></span>
                <span className="fog-cloud fog-cloud-5"></span>
                <span className="fog-cloud fog-cloud-6"></span>
                <span className="fog-grain"></span>
            </div>
            <div ref={veilRef} className="fog-scroll-veil" aria-hidden="true" />
        </>
    );
};

export default Fog;
