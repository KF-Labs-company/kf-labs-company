import { Icon } from '@iconify/react'

const products = [
    {
        title: 'Central DOCS',
        icon: 'f7:doc-fill',
        description:
            'Ferramentas online gratuitas para gerenciamento diário de arquivos',
        color: 'blue',
        featured: false,
        delay: '0.2s',
        items: [
            'Comprima PDFs instantaneamente',
            'Mesclar e dividir documentos',
            'Converta imagens e vídeos',
            'Organize arquivos facilmente',
        ],
    },
    {
        title: 'Fios de Encanto',
        icon: 'ph:yarn-fill',
        description:
            'Uma plataforma moderna para vender peças artesanais em crochê.',
        color: 'purple',
        featured: false,
        delay: '0.4s',
        items: [
            'Loja online completa para vender peças de crochê',
            'Catálogo moderno para exibir produtos artesanais',
            'Experiência prática e encantadora para seus clientes',
            'Gestão simples de pedidos, vendas e entregas',
        ],
    },
    {
        title: 'Troca Fácil Auto',
        icon: 'boxicons:car-filled',
        description: 'Plataforma SaaS completa para gestão automotiva',
        color: 'green',
        featured: true,
        delay: '0.6s',
        items: [
            'Para mecânicos e oficinas',
            'Para lojas e varejistas',
            'Para clientes finais',
            'Colaboração em tempo real',
        ],
    },
]

export default function CardProduct() {
    return (
        <div className="grid md:grid-cols-3 gap-8 mb-12">
            {products.map((product) => {
                const ProductIcon = product.icon
                return (
                    <div
                        key={product.title}
                        className={`group relative bg-linear-to-br from-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-8 hover:border-${product.color}-500/50 transition-all duration-300 overflow-hidden animate-fade-in-up`}
                        style={{ animationDelay: product.delay }}
                    >
                        <div
                            className={`absolute inset-0 bg-linear-to-r from-${product.color}-600/0 to-${product.color}-600/0 group-hover:from-${product.color}-600/10 group-hover:to-${product.color}-600/10 transition-all duration-300`}
                        ></div>

                        {product.featured && (
                            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                                <span className="text-green-300 text-xs font-semibold">
                                    EM DESTAQUE
                                </span>
                            </div>
                        )}

                        <div className="relative z-10">
                            <div
                                className={`inline-block p-3 bg-${product.color}-500/20 rounded-lg mb-4`}
                            >
                                <Icon
                                    icon={product.icon}
                                    className={`w-6 h-6 text-${product.color}-400`}
                                />
                            </div>

                            <h3
                                className={`text-2xl font-bold mb-2 text-${product.color}-400`}
                            >
                                {product.title}
                            </h3>

                            <p className="text-slate-300 mb-6">
                                {product.description}
                            </p>

                            <div className="space-y-3 mb-8">
                                {product.items.map((item) => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-3 text-slate-300"
                                    >
                                        <Icon
                                            icon="tabler:check-filled"
                                            className="text-green-400 w-5 h-5"
                                        />

                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>

                            <div
                                className={`flex items-center gap-2 text-${product.color}-400 font-semibold group/link cursor-pointer`}
                            >
                                <span>Saiba mais</span>

                                <Icon
                                    icon="mingcute:arrow-right-fill"
                                    className={`text-${product.color}-400 w-6 h-6 group-hover/link:translate-x-1 transition-transform`}
                                />
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
