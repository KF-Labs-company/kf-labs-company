'use client'

import Link from 'next/link'
import { Icon } from '@iconify/react'

export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1
                    className="text-5xl md:text-7xl lg:text-8xl font-bold text-center mb-6 animate-fade-in-up"
                    style={{ animationDelay: '0.2s' }}
                >
                    <span className="bg-linear-to-r from-blue-300 via-blue-500 to-blue-300 bg-clip-text text-transparent">
                        KF LABS COMPANY
                    </span>
                </h1>

                <p
                    className="text-xl -mt-7 md:text-2xl text-center text-blue-400 mb-4 animate-fade-in-up"
                    style={{ animationDelay: '0.4s' }}
                >
                    Creating smart solutions
                </p>

                <p
                    className="text-justify text-slate-300 max-w-2xl mx-auto mb-12 animate-fade-in-up"
                    style={{ animationDelay: '0.6s' }}
                >
                    Somos uma empresa de tecnologia focada no desenvolvimento de
                    produtos digitais inovadores, criados para resolver
                    problemas reais com eficiência e simplicidade. Cada solução
                    que entregamos é pensada nos mínimos detalhes da experiência
                    do usuário à arquitetura técnica garantindo performance,
                    confiabilidade e evolução contínua. Nosso compromisso é
                    construir produtos que gerem valor de verdade, com
                    excelência técnica e visão de longo prazo.
                </p>

                <div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up"
                    style={{ animationDelay: '0.8s' }}
                >
                    <Link
                        href="#products"
                        className="group relative px-8 py-4 rounded-lg bg-linear-to-r from-blue-600 to-cyan-600 text-white font-semibold overflow-hidden transition-all hover:scale-105"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            Explore nossos produtos
                            <Icon
                                icon="mingcute:arrow-right-fill"
                                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                            />
                        </span>
                        <div className="absolute inset-0 bg-linear-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </Link>

                    <button className="px-8 py-4 rounded-lg border border-gray-600 hover:border-gray-400 text-white font-semibold transition-all hover:bg-white/5 hover:scale-105">
                        Demonstração
                    </button>
                </div>

                <div className="grid grid-cols-3 gap-5 mt-20 pt-12 border-t border-gray-800">
                    <div
                        className="bg-white/5 py-20 border border-white/5 rounded-md text-center animate-fade-in-up"
                        style={{ animationDelay: '1s' }}
                    >
                        <p className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                            3
                        </p>
                        <p className="text-gray-400">Produtos</p>
                    </div>
                    <div
                        className="bg-white/5 py-20 border border-white/5 rounded-md text-center animate-fade-in-up"
                        style={{ animationDelay: '1.2s' }}
                    >
                        <p className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                            ∞
                        </p>
                        <p className="text-gray-400">Possibilities</p>
                    </div>
                    <div
                        className="bg-white/5 py-20 border border-white/5 rounded-md text-center animate-fade-in-up"
                        style={{ animationDelay: '1.4s' }}
                    >
                        <p className="text-3xl md:text-4xl font-bold text-purple-400 mb-2">
                            Inteligentes
                        </p>
                        <p className="text-gray-400">Soluções</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
