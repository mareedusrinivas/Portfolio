import React from 'react';

const Hero = () => {
    return (
        <section className="min-h-screen flex items-center bg-slate-900 relative overflow-hidden py-20 lg:py-0" id="home">
            {/* Background geometric shapes */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-500/10 to-transparent rounded-l-full transform scale-150 translate-x-1/4 z-0 hidden lg:block"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24 max-w-6xl mx-auto">
                    <div className="flex-1 text-center lg:text-left">
                        <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-white leading-tight">
                            Hi, I'm <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Srinivas</span>
                        </h1>
                        <h2 className="text-2xl lg:text-3xl mb-8 text-gray-300 font-medium">
                            Frontend Developer & Designer
                        </h2>
                        <p className="text-lg lg:text-xl mb-10 max-w-2xl text-gray-400 leading-relaxed mx-auto lg:mx-0">
                            I create user-friendly and visually appealing websites that help businesses grow.
                            With a passion for clean code and modern design, I bring ideas to life through
                            innovative web solutions. Let's work together to build something amazing!
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <a href="#projects" className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg shadow-cyan-500/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/50">
                                View My Work
                            </a>
                            <a href="#contact" className="px-8 py-3 bg-transparent text-cyan-400 border-2 border-cyan-400 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-900 transition-all shadow-lg hover:-translate-y-1 hover:shadow-xl">
                                Contact Me
                            </a>
                        </div>
                    </div>
                    <div className="flex-1 relative flex justify-center lg:justify-center">
                        <div className="relative w-72 h-72 lg:w-96 lg:h-96">
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
                            <img
                                src="/srinu1.jpg"
                                alt="Srinivas"
                                className="relative w-full h-full object-cover rounded-full border-4 border-cyan-400/30 shadow-2xl shadow-cyan-500/20 hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
