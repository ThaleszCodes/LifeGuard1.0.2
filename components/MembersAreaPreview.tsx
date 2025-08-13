
import React from 'react';

const ModuleItem: React.FC<{ number: string; title: string; isLocked?: boolean }> = ({ number, title, isLocked }) => (
    <div className="flex items-center p-3 bg-slate-700/50 rounded-lg mb-3 cursor-pointer hover:bg-slate-600/80 transition-colors">
        <div className="flex items-center justify-center h-10 w-10 rounded-full bg-brand-red text-white font-bold text-lg mr-4">{number}</div>
        <span className="flex-grow text-white font-semibold">{title}</span>
        {isLocked ? 
            <LockIcon className="h-5 w-5 text-gray-400" /> : 
            <PlayIcon className="h-6 w-6 text-green-400" />
        }
    </div>
);


const MembersAreaPreview: React.FC = () => {
    return (
        <section className="py-20 bg-brand-red">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-4xl font-extrabold text-white">VEJA SUA ÁREA DE MEMBROS EXCLUSIVA</h2>
                <p className="mt-4 text-lg text-red-200 max-w-3xl mx-auto">Aulas diretas ao ponto, sem enrolação, para você aprender de verdade em um ambiente moderno e de fácil navegação.</p>
                <div className="mt-12 max-w-4xl mx-auto bg-slate-800 rounded-xl shadow-2xl p-4 border-4 border-slate-600 transform hover:scale-105 transition-transform duration-500">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Sidebar */}
                        <div className="md:col-span-1 bg-slate-900 p-4 rounded-lg">
                            <h3 className="text-white font-bold text-xl mb-4 border-b border-slate-700 pb-2">Módulos do Curso</h3>
                            <ModuleItem number="1" title="RCP e DEA" />
                            <ModuleItem number="2" title="Engasgo" />
                            <ModuleItem number="3" title="Hemorragias" isLocked />
                            <ModuleItem number="4" title="Queimaduras" isLocked />
                            <ModuleItem number="5" title="Bônus: Crises" isLocked />
                        </div>

                        {/* Main Content */}
                        <div className="md:col-span-2">
                             <div className="relative aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
                                <img src="https://picsum.photos/seed/firstaid/800/450" alt="Video player preview" className="w-full h-full object-cover opacity-70"/>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                                <PlayCircleIcon className="absolute h-20 w-20 text-white/80 cursor-pointer hover:text-white transition-colors" />
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h4 className="text-white font-bold text-2xl">Módulo 1: RCP de Alto Impacto</h4>
                                    <p className="text-red-200">Aprenda a técnica que salva vidas.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

// SVG Icons
const LockIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 2a3 3 0 00-3 3v1H6a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2V8a2 2 0 00-2-2h-1V5a3 3 0 00-3-3zm-1 5v1h2V7a1 1 0 00-2 0z" clipRule="evenodd" />
    </svg>
);
const PlayIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);
const PlayCircleIcon: React.FC<{className: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export default MembersAreaPreview;
