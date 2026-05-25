import HeroSection from '@/components/sections/HeroSection'
import ProductsSection from '@/components/sections/ProductsSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/sections/Footer'

export default function Home() {
    return (
        <div className="overflow-hidden">
            <HeroSection />
            <ProductsSection />
            <FeaturesSection />
            <CTASection />
            <Footer />
        </div>
    )
}
