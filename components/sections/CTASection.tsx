'use client'

import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTASection() {
    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <div className="relative bg-linear-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl p-12 md:p-16 overflow-hidden animate-fade-in">
                    <div className="absolute inset-0 bg-linear-to-r from-blue-600/0 to-purple-600/0 hover:from-blue-600/20 hover:to-purple-600/20 transition-all duration-500"></div>
                    <div className="relative z-10 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 mb-6">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span className="text-sm text-blue-200">
                                Pronto para começar?
                            </span>
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                            Junte-se a milhares de
                            <span className="block bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                                Usuários satisfeitos em todo o Brasil.
                            </span>
                        </h2>

                        <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg text-justify mt-10">
                            Comece a usar nossos produtos hoje mesmo e descubra
                            como a tecnologia certa pode transformar a sua
                            rotina. Nossos produtos foram desenvolvidos para
                            entregar valor desde o primeiro acesso, sem
                            complicações, sem burocracia.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="group relative px-8 py-4 rounded-lg bg-linear-to-r from-blue-600 to-cyan-600 text-white font-semibold overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50">
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Acessar Central DOCS
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>

                            <button className="group relative px-8 py-4 rounded-lg bg-linear-to-r from-purple-600 to-purple-900 text-white font-semibold overflow-hidden transition-all hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50">
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    Acessar Troca Fácil Auto
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
