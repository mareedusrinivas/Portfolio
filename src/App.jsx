import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Fog from './components/Fog';
import AmbientCanvas from './components/AmbientCanvas';
import useSmoothScroll from './hooks/useSmoothScroll';
import './index.css';

function App() {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useSmoothScroll();

    useEffect(() => {
        let frame = null;

        const update = () => {
            setShowBackToTop(window.scrollY > 500);
            frame = null;
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="relative min-h-screen bg-black">
            <Fog />
            <AmbientCanvas />

            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[#ff4d1a] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
            >
                Skip to content
            </a>

            <Header />

            <main id="main" className="relative z-10">
                <Hero />
                <About />
                <Projects />
                <Skills />
                <Contact />
            </main>

            <Footer />

            <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className={`group fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/90 text-zinc-300 shadow-lg shadow-black/70 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[#ff4d1a]/65 hover:text-[#ff6b3d] hover:shadow-[0_0_24px_rgba(255,77,26,0.3)] ${
                    showBackToTop
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-3 opacity-0'
                }`}
            >
                <i
                    className="fa-solid fa-arrow-up text-sm transition-transform duration-300 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                ></i>
            </button>
        </div>
    );
}

export default App;
