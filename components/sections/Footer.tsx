'use client'

import { Icon } from '@iconify/react'
import Link from 'next/link'

export default function Footer() {
    const productLinks = [
        { label: 'Central DOCS', href: '/' },
        { label: 'Fios de Encanto', href: '/#' },
        { label: 'Troca Fácil auto', href: '/##' },
    ]

    return (
        <footer
            className="overflow-hidden z-50 border-b border-white/5 bg-black/70 backdrop-blur-2xl"
            itemScope
            itemType="https://schema.org/Organization"
        >
            <div className="relative mx-auto max-w-5xl px-6 pt-12 pb-6">
                <div className="mb-10 grid grid-cols-[2fr_1fr_1fr] gap-5">
                    <div className="hidden sm:block">
                        <Link href="/" className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10">
                                <Icon
                                    icon="mdi:company"
                                    className="text-3xl text-blue-400"
                                />
                            </div>

                            <div>
                                <strong className="text-lg font-bold text-white hidden sm:block">
                                    KF Labs Company
                                </strong>

                                <p className="text-sm text-slate-400 hidden md:block">
                                    Creating smart solutions
                                </p>
                            </div>
                        </Link>
                    </div>

                    {[{ title: 'Produtos', links: productLinks }].map(
                        ({ title, links }) => (
                            <div key={title}>
                                <p className="mb-4 text-md font-semibold text-blue-400">
                                    {title}
                                </p>

                                <div className="flex flex-col gap-2">
                                    {links.map(({ label, href }) => (
                                        <Link
                                            key={href}
                                            href={href}
                                            className="group flex items-center gap-1.5 text-slate-400 hover:text-white text-sm transition-all duration-200"
                                        >
                                            {label}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )
                    )}
                </div>

                <div>
                    <p
                        itemProp="copyrightYear"
                        className="text-sm text-slate-400 text-center"
                    >
                        © 2026 <span>KF Labs Company</span>. Todos os direitos
                        reservados.
                    </p>
                </div>
            </div>
        </footer>

        // <footer className="bg-gray-900/50 border-t border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        //     <div className="max-w-7xl mx-auto">
        //         <div className="grid md:grid-cols-4 gap-8 mb-12">
        //             {/* Brand */}
        //             <div className="col-span-1 md:col-span-2">
        //                 <h3 className="text-2xl font-bold bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
        //                     KF LABS
        //                 </h3>
        //                 <p className="text-gray-400 mb-4">
        //                     Creating smart solutions for your everyday
        //                     challenges.
        //                 </p>
        //                 <div className="flex gap-4">
        //                     <a
        //                         href="#"
        //                         className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-300 transition-all"
        //                     >
        //                         <Code className="w-5 h-5" />
        //                     </a>
        //                     <a
        //                         href="#"
        //                         className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-300 transition-all"
        //                     >
        //                         {/* <Linkedin className="w-5 h-5" /> */}
        //                     </a>
        //                     <a
        //                         href="#"
        //                         className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-300 transition-all"
        //                     >
        //                         {/* <Twitter className="w-5 h-5" /> */}
        //                     </a>
        //                     <a
        //                         href="mailto:contact@kflabs.com"
        //                         className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-gray-300 transition-all"
        //                     >
        //                         <Mail className="w-5 h-5" />
        //                     </a>
        //                 </div>
        //             </div>

        //             {/* Products */}
        //             <div>
        //                 <h4 className="font-semibold text-white mb-4">
        //                     Products
        //                 </h4>
        //                 <ul className="space-y-2">
        //                     <li>
        //                         <a
        //                             href="#"
        //                             className="text-gray-400 hover:text-white transition-colors"
        //                         >
        //                             Central DOCS
        //                         </a>
        //                     </li>
        //                     <li>
        //                         <a
        //                             href="#"
        //                             className="text-gray-400 hover:text-white transition-colors"
        //                         >
        //                             Troca Fácil Auto
        //                         </a>
        //                     </li>
        //                 </ul>
        //             </div>

        //             {/* Resources */}
        //             <div>
        //                 <h4 className="font-semibold text-white mb-4">
        //                     Company
        //                 </h4>
        //                 <ul className="space-y-2">
        //                     <li>
        //                         <a
        //                             href="#"
        //                             className="text-gray-400 hover:text-white transition-colors"
        //                         >
        //                             About Us
        //                         </a>
        //                     </li>
        //                     <li>
        //                         <a
        //                             href="#"
        //                             className="text-gray-400 hover:text-white transition-colors"
        //                         >
        //                             Contact
        //                         </a>
        //                     </li>
        //                     <li>
        //                         <a
        //                             href="#"
        //                             className="text-gray-400 hover:text-white transition-colors"
        //                         >
        //                             Privacy Policy
        //                         </a>
        //                     </li>
        //                     <li>
        //                         <a
        //                             href="#"
        //                             className="text-gray-400 hover:text-white transition-colors"
        //                         >
        //                             Terms of Service
        //                         </a>
        //                     </li>
        //                 </ul>
        //             </div>
        //         </div>

        //         {/* Divider */}
        //         <div className="border-t border-gray-800 pt-8">
        //             <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
        //                 <p>&copy; 2026 KF LABS COMPANY. All rights reserved.</p>
        //                 <p>Creating smart solutions for a better tomorrow.</p>
        //             </div>
        //         </div>
        //     </div>
        // </footer>
    )
}
