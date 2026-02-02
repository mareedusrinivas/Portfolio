import React from 'react';

const Skills = () => {
    return (
        <section className="py-20 bg-slate-800" id="skills">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl lg:text-4xl font-bold text-center mb-6 text-cyan-400 relative after:content-[''] after:absolute after:-bottom-4 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-gradient-to-r after:from-cyan-400 after:to-blue-500">My Skills</h2>
                <p className="text-center text-lg text-gray-300 max-w-2xl mx-auto mb-16">
                    I have a diverse skill set that allows me to tackle various design challenges effectively.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Frontend Development */}
                    <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 p-8 rounded-xl shadow-sm shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 group">
                        <div className="text-4xl text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i className="fas fa-laptop-code"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-6 text-white">Frontend Development</h3>
                        <div className="flex flex-wrap gap-3">
                            {['HTML5', 'CSS3', 'Tailwind CSS', 'JavaScript (ES6+)', 'React.js', 'API integration'].map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-slate-800 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium hover:bg-cyan-500/10 transition-colors">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Backend Development */}
                    <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 p-8 rounded-xl shadow-sm shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 group">
                        <div className="text-4xl text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i className="fas fa-server"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-6 text-white">Backend Development</h3>
                        <div className="flex flex-wrap gap-3">
                            {['Java', 'Database connectivity', 'CRUD operations', 'Python', 'FastAPI', 'API integration'].map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-slate-800 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium hover:bg-cyan-500/10 transition-colors">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Database Skills */}
                    <div className="bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 p-8 rounded-xl shadow-sm shadow-cyan-500/10 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 group">
                        <div className="text-4xl text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                            <i className="fas fa-database"></i>
                        </div>
                        <h3 className="text-xl font-bold mb-6 text-white">Database Skills</h3>
                        <div className="flex flex-wrap gap-3">
                            {['MySQL','MongoDB'].map((skill, index) => (
                                <span key={index} className="px-3 py-1 bg-slate-800 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium hover:bg-cyan-500/10 transition-colors">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
