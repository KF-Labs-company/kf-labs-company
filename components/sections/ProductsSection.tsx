import CardProduct from '../system/CardProduct'

export default function ProductsSection() {
    return (
        <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    <span className="bg-linear-to-r from-blue-300 via-blue-500 to-blue-300 bg-clip-text text-transparent">
                        Nossos produtos
                    </span>
                </h2>
                <p className="text-slate-300 max-w-2xl mx-auto">
                    Soluções poderosas projetadas para resolver seus desafios
                    diários
                </p>
            </div>

            <CardProduct />
        </section>
    )
}
