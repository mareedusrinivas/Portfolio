import React, { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 26;
const LINK_DISTANCE = 115;
const MOUSE_RADIUS = 155;

const AmbientCanvas = () => {
    const canvasRef = useRef(null);
    const spotlightRef = useRef(null);

    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) return undefined;

        const canvas = canvasRef.current;
        const spotlight = spotlightRef.current;
        if (!canvas) return undefined;

        const ctx = canvas.getContext('2d');
        if (!ctx) return undefined;

        const finePointer = window.matchMedia('(pointer: fine)').matches;
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const mouse = {
            x: width * 0.5,
            y: height * 0.3,
            targetX: width * 0.5,
            targetY: height * 0.3,
            active: false,
        };

        const createParticles = () =>
            Array.from({ length: width < 768 ? 14 : PARTICLE_COUNT }, (_, i) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.24,
                vy: (Math.random() - 0.5) * 0.24,
                radius: 0.9 + Math.random() * 1.2,
                alpha: 0.14 + Math.random() * 0.25,
                hue: i % 4 === 0 ? '220, 38, 38' : '255, 77, 26',
                phase: Math.random() * Math.PI * 2,
            }));

        let particles = createParticles();
        let frameId = null;
        let tick = 0;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            particles = createParticles();
        };

        const onPointerMove = (event) => {
            mouse.targetX = event.clientX;
            mouse.targetY = event.clientY;
            mouse.active = true;
        };

        const onPointerLeave = () => {
            mouse.active = false;
        };

        const render = () => {
            if (!document.hidden) {
                tick += 0.012;
                ctx.clearRect(0, 0, width, height);

                mouse.x += (mouse.targetX - mouse.x) * 0.09;
                mouse.y += (mouse.targetY - mouse.y) * 0.09;

                if (spotlight && finePointer) {
                    spotlight.style.opacity = mouse.active ? '1' : '0.32';
                    spotlight.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
                }

                for (let i = 0; i < particles.length; i += 1) {
                    const p = particles[i];
                    p.x += p.vx;
                    p.y += p.vy;

                    if (p.x < -10) p.x = width + 10;
                    if (p.x > width + 10) p.x = -10;
                    if (p.y < -10) p.y = height + 10;
                    if (p.y > height + 10) p.y = -10;

                    if (mouse.active && finePointer) {
                        const dx = p.x - mouse.x;
                        const dy = p.y - mouse.y;
                        const dist = Math.hypot(dx, dy);
                        if (dist > 0 && dist < MOUSE_RADIUS) {
                            const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.35;
                            p.x += (dx / dist) * force;
                            p.y += (dy / dist) * force;
                        }
                    }

                    const pulse = 0.78 + Math.sin(tick * 1.8 + p.phase) * 0.22;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${p.hue}, ${(p.alpha * pulse).toFixed(3)})`;
                    ctx.fill();

                    for (let j = i + 1; j < particles.length; j += 1) {
                        const q = particles[j];
                        const dx = p.x - q.x;
                        const dy = p.y - q.y;
                        const dist = Math.hypot(dx, dy);

                        if (dist < LINK_DISTANCE) {
                            const opacity = (1 - dist / LINK_DISTANCE) * 0.08;
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(q.x, q.y);
                            ctx.strokeStyle = `rgba(255, 77, 26, ${opacity.toFixed(3)})`;
                            ctx.lineWidth = 0.65;
                            ctx.stroke();
                        }
                    }

                    if (mouse.active && finePointer) {
                        const mdx = p.x - mouse.x;
                        const mdy = p.y - mouse.y;
                        const mdist = Math.hypot(mdx, mdy);
                        if (mdist < MOUSE_RADIUS) {
                            const opacity = (1 - mdist / MOUSE_RADIUS) * 0.16;
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(mouse.x, mouse.y);
                            ctx.strokeStyle = `rgba(255, 107, 61, ${opacity.toFixed(3)})`;
                            ctx.lineWidth = 0.75;
                            ctx.stroke();
                        }
                    }
                }
            }

            frameId = requestAnimationFrame(render);
        };

        resize();
        window.addEventListener('resize', resize);
        if (finePointer) {
            window.addEventListener('pointermove', onPointerMove, { passive: true });
            document.addEventListener('pointerleave', onPointerLeave);
        }

        frameId = requestAnimationFrame(render);

        return () => {
            window.removeEventListener('resize', resize);
            if (finePointer) {
                window.removeEventListener('pointermove', onPointerMove);
                document.removeEventListener('pointerleave', onPointerLeave);
            }
            if (frameId) cancelAnimationFrame(frameId);
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
            <canvas ref={canvasRef} className="block h-full w-full" />
            <div
                ref={spotlightRef}
                className="pointer-events-none fixed -left-72 -top-72 h-[36rem] w-[36rem] rounded-full opacity-0 transition-opacity duration-500"
                style={{
                    background:
                        'radial-gradient(circle, rgba(255, 77, 26, 0.085) 0%, rgba(220, 38, 38, 0.03) 42%, transparent 70%)',
                    willChange: 'transform',
                }}
            />
        </div>
    );
};

export default AmbientCanvas;
