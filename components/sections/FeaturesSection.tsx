'use client'

import { Zap, Shield, Gauge, Users, Cloud, Smartphone } from 'lucide-react'

const features = [
    {
        icon: Zap,
        title: 'Extremamente Rápido',
        description:
            'Performance otimizada para uma experiência fluida e sem travamentos',
        bgColor: 'bg-yellow-500/20',
    },
    {
        icon: Shield,
        title: 'Seguro e Confiável',
        description: 'Segurança de nível empresarial para a sua tranquilidade',
        bgColor: 'bg-green-500/20',
    },
    {
        icon: Gauge,
        title: 'Fácil de Usar',
        description: 'Interface intuitiva que exige o mínimo de aprendizado',
        bgColor: 'bg-blue-500/20',
    },
    {
        icon: Users,
        title: 'Colaborativo',
        description:
            'Recursos para equipes trabalharem juntas com mais produtividade',
        bgColor: 'bg-purple-500/20',
    },
    {
        icon: Cloud,
        title: 'Baseado na Nuvem',
        description:
            'Acesse de qualquer lugar, a qualquer hora, em qualquer dispositivo',
        bgColor: 'bg-cyan-500/20',
    },
    {
        icon: Smartphone,
        title: 'Pronto para Mobile',
        description:
            'Design responsivo que funciona perfeitamente em todos os dispositivos',
        bgColor: 'bg-pink-500/20',
    },
]

export default function FeaturesSection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Por que escolher
                        <span className="block bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Nossas soluções?
                        </span>
                    </h2>
                    <p className="text-slate-300 max-w-2xl mx-auto">
                        Construído com tecnologia de ponta e projetado para
                        empresas modernas
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <div
                                key={index}
                                className="group relative bg-linear-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-xl p-6 hover:border-gray-500 transition-all duration-300 overflow-hidden animate-fade-in-up"
                                style={{ animationDelay: `${0.1 * index}s` }}
                            >
                                <div className="absolute inset-0 bg-linear-to-r from-gray-800/0 to-gray-700/0 group-hover:from-gray-800/50 group-hover:to-gray-700/50 transition-all duration-300"></div>

                                <div className="relative z-10">
                                    <div
                                        className={`inline-block p-3 ${feature.bgColor} rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300`}
                                    >
                                        <Icon
                                            className={`w-6 h-6 text-slate-300`}
                                        />
                                    </div>

                                    <h3
                                        className={`text-lg font-bold mb-2 text-slate-300`}
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-slate-300 text-md">
                                        {feature.description}
                                    </p>

                                    <div
                                        className={`mt-4 h-1 w-0 bg-linear-to-r from-blue-400 to-transparent group-hover:w-full transition-all duration-300`}
                                    ></div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
