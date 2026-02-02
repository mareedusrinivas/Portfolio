import React from 'react';

const Projects = () => {
    return (
        <section className="py-20 bg-slate-900" id="projects">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-center mb-6 text-cyan-400 relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-cyan-400 after:to-blue-500">My Projects</h2>
                <p className="text-center text-lg text-gray-300 max-w-2xl mx-auto mb-16">
                    Here are some of my projects. Each one was crafted with attention to detail
                    and a focus on delivering the client's vision.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {/* Project 1 */}
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl overflow-hidden shadow-lg shadow-cyan-500/10 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 group">
                        <div className="relative overflow-hidden h-64">
                            <img src="/Waystream.jpg" alt="Project 1" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <a href="https://way-stream.vercel.app/index.html" className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-semibold hover:from-cyan-600 hover:to-blue-600 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-lg shadow-cyan-500/50" target="_blank" rel="noopener noreferrer">
                                    View Project
                                </a>
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">Waystream</h3>
                            <p className="text-gray-300 mb-6 leading-relaxed line-clamp-3">
                                A comprehensive branding project for Waystream, including logo design,
                                business cards, and marketing materials that reflect their innovative approach.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1 bg-slate-700/50 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium">HTML</span>
                                <span className="px-3 py-1 bg-slate-700/50 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium">CSS</span>
                                <span className="px-3 py-1 bg-slate-700/50 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium">JavaScript</span>
                            </div>
                        </div>
                    </div>
                    {/* Project 2 */}
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl overflow-hidden shadow-lg shadow-cyan-500/10 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 group">
                        <div className="relative overflow-hidden h-64">
                            <img src="/TODO.jpg" alt="Todo List" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <a href="https://todolist-lyart-kappa.vercel.app/" className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full font-semibold hover:from-cyan-600 hover:to-blue-600 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-lg shadow-cyan-500/50" target="_blank" rel="noopener noreferrer">
                                    View Project
                                </a>
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">Todo List</h3>
                            <p className="text-gray-300 mb-6 leading-relaxed line-clamp-3">
                                User interface and experience design for a todo list application,
                                focusing on intuitive navigation and visual appeal.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1 bg-slate-700/50 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium">HTML</span>
                                <span className="px-3 py-1 bg-slate-700/50 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium">CSS</span>
                                <span className="px-3 py-1 bg-slate-700/50 text-cyan-400 border border-cyan-500/30 rounded-full text-sm font-medium">JavaScript</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
