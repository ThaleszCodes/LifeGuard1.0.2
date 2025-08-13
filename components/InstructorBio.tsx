
import React from 'react';

const InstructorBio: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center bg-white p-8 rounded-lg shadow-xl border-l-8 border-brand-red">
                    <div className="md:w-1/3 text-center md:text-left mb-6 md:mb-0">
                        <img 
                            src="https://picsum.photos/seed/instructor/400/400" 
                            alt="Instrutora Tamires Alves"
                            className="w-48 h-48 rounded-full mx-auto md:mx-0 object-cover border-4 border-brand-red shadow-lg"
                        />
                    </div>
                    <div className="md:w-2/3 md:pl-10">
                        <h2 className="text-3xl font-bold text-gray-900">Conheça sua Instrutora</h2>
                        <h3 className="text-4xl font-extrabold text-brand-red mt-1">Tamires Alves</h3>
                        <p className="mt-4 text-lg text-gray-700">
                            Com vasta experiência em atendimento pré-hospitalar e apaixonada por ensinar, Tamires Alves acredita que todos deveriam ter o conhecimento para salvar uma vida. Sua didática é focada na prática, simulando cenários reais para que você sinta confiança total ao agir em uma emergência.
                        </p>
                        <p className="mt-4 text-gray-600 italic">
                            "Meu objetivo não é formar médicos, mas sim heróis do dia a dia. Pessoas comuns com o poder de fazer a diferença quando mais importa."
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InstructorBio;
