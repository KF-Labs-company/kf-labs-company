'use client'

import { Icon } from '@iconify/react'
import { File, Zap, Users, Wrench, Lock, Cloud } from 'lucide-react'

export default function ProductsSection() {
    return (
        <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-linear-to-r from-blue-300 via-blue-500 to-blue-300 bg-clip-text text-transparent">
                            Nossos produtos
                        </span>
                    </h2>
                    <p className="text-slate-300 max-w-2xl mx-auto">
                        Soluções poderosas projetadas para resolver seus
                        desafios diários
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div
                        className="group relative bg-linear-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 overflow-hidden animate-fade-in-up"
                        style={{ animationDelay: '0.2s' }}
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-blue-600/0 to-cyan-600/0 group-hover:from-blue-600/10 group-hover:to-cyan-600/10 transition-all duration-300"></div>

                        <div className="relative z-10">
                            <div className="inline-block p-3 bg-blue-500/20 rounded-lg mb-4">
                                <File className="w-6 h-6 text-blue-400" />
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-blue-400">
                                Central DOCS
                            </h3>
                            <p className="text-slate-300 mb-6">
                                Ferramentas online gratuitas para gerenciamento
                                diário de arquivos
                            </p>

                            <div className="space-y-3 mb-8">
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Icon
                                        icon="tabler:check-filled"
                                        className="text-green-400 w-6 h-6"
                                    />
                                    <span>Comprima PDFs instantaneamente</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Icon
                                        icon="tabler:check-filled"
                                        className="text-green-400 w-6 h-6"
                                    />
                                    <span>Mesclar e dividir documentos</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Icon
                                        icon="tabler:check-filled"
                                        className="text-green-400 w-6 h-6"
                                    />
                                    <span>Converta imagens e vídeos</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Icon
                                        icon="tabler:check-filled"
                                        className="text-green-400 w-6 h-6"
                                    />
                                    <span>Organize arquivos facilmente</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-blue-400 font-semibold group/link cursor-pointer">
                                <span>Saiba mais</span>
                                <Icon
                                    icon="mingcute:arrow-right-fill"
                                    className="text-blue-400 w-6 h-6 group-hover/link:translate-x-1 transition-transform"
                                />
                            </div>
                        </div>
                    </div>

                    <div
                        className="group relative bg-linear-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300 overflow-hidden animate-fade-in-up"
                        style={{ animationDelay: '0.4s' }}
                    >
                        <div className="absolute inset-0 bg-linear-to-r from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 transition-all duration-300"></div>

                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                            <span className="text-purple-300 text-xs font-semibold">
                                EM DESTAQUE
                            </span>
                        </div>

                        <div className="relative z-10">
                            <div className="inline-block p-3 bg-purple-500/20 rounded-lg mb-4">
                                <Wrench className="w-6 h-6 text-purple-400" />
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-purple-400">
                                Troca Fácil Auto
                            </h3>
                            <p className="text-slate-300 mb-6">
                                Plataforma SaaS completa para gestão automotiva
                            </p>

                            <div className="space-y-3 mb-8">
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Wrench className="w-4 h-4 text-purple-400" />
                                    <span>Para mecânicos e oficinas</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Users className="w-4 h-4 text-purple-400" />
                                    <span>Para lojas e varejistas</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Users className="w-4 h-4 text-purple-400" />
                                    <span>Para clientes finais</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300">
                                    <Cloud className="w-4 h-4 text-purple-400" />
                                    <span>Colaboração em tempo real</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-purple-400 font-semibold group/link cursor-pointer">
                                <span>Saiba mais</span>
                                <Icon
                                    icon="mingcute:arrow-right-fill"
                                    className="text-purple-400 w-6 h-6 group-hover/link:translate-x-1 transition-transform"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
