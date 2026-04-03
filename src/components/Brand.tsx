import { useBrands } from "../hooks/useBrands";


export const Brands = () => {
    const { data: brands, isLoading } = useBrands();

    if (isLoading) return null;

    return (
        <section className="bg-[#0F0F0F] py-20 border-t border-white/10">
            <div className="container mx-auto px-4">
                <h2 className="text-white text-4xl font-logo uppercase tracking-widest text-center mb-10">
                    Наши бренды
                </h2>
                <div className="w-40 h-[1px] bg-white mx-auto mb-16"></div>
                
            <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20">
    {brands?.map((brand) => (
        <div key={brand.id} className="flex justify-center items-center w-32 md:w-40">
            <img 
                src={brand.image_url} 
                alt={brand.name} 
                className="h-12 md:h-16 object-contain filter brightness-0 invert opacity-70 hover:opacity-100 transition duration-300"
            />
        </div>
    ))}
</div>
            </div>
        </section>
    );
};