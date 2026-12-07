import { useEffect } from 'react';

const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const useSmoothScroll = () => {
    useEffect(() => {
        let frame = null;

        const scrollToTarget = (target) => {
            const start = window.scrollY;
            const headerOffset = 64;
            const maxScroll = Math.max(
                0,
                document.documentElement.scrollHeight - window.innerHeight
            );
            const end = Math.min(
                maxScroll,
                Math.max(0, target.getBoundingClientRect().top + start - headerOffset)
            );
            const distance = end - start;

            if (frame) cancelAnimationFrame(frame);

            if (Math.abs(distance) < 2) {
                window.scrollTo({ top: end, behavior: 'instant' });
                return;
            }

            const duration = Math.min(1800, Math.max(850, Math.abs(distance) * 0.9));
            let startTime = null;

            const step = (now) => {
                if (startTime === null) startTime = now;
                const progress = Math.min((now - startTime) / duration, 1);

                window.scrollTo({
                    top: start + distance * easeInOutCubic(progress),
                    behavior: 'instant',
                });

                if (progress < 1) {
                    frame = requestAnimationFrame(step);
                } else {
                    frame = null;
                }
            };

            frame = requestAnimationFrame(step);
        };

        const handleClick = (event) => {
            const link = event.target.closest('a[href^="#"]');
            if (!link) return;

            const href = link.getAttribute('href');
            if (!href || href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            event.preventDefault();
            scrollToTarget(target);

            if (window.history.replaceState) {
                window.history.replaceState(null, '', href);
            }
        };

        document.addEventListener('click', handleClick);

        return () => {
            document.removeEventListener('click', handleClick);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);
};

export default useSmoothScroll;
